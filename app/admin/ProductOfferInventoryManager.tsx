"use client";

import { useActionState } from "react";
import type { ProductOfferInventory } from "../../lib/cms";
import type { ProductOfferDefinition } from "../../lib/productOffers";
import { saveProductOfferInventory, type CmsActionState } from "./actions";

const initialState: CmsActionState = { message: "", success: true };

function ProductOfferStockRow({
  offer,
  stockQuantity,
  tableReady,
}: {
  offer: ProductOfferDefinition;
  stockQuantity: number | null;
  tableReady: boolean;
}) {
  const [state, saveAction, isSaving] = useActionState(saveProductOfferInventory, initialState);
  const inputId = `stock-${offer.id}`;

  return (
    <article className="cms-stock-row">
      <div className="cms-stock-offer-info">
        <p className="cms-stock-category">{offer.category}</p>
        <h4>{offer.displayName}</h4>
        <p>
          {offer.weights?.map((weight) => weight.label).join(" · ") ||
            offer.priceOptions?.map((option) => option.label).join(" · ") ||
            `Sold by ${offer.stockUnit}`}
        </p>
      </div>
      <form action={saveAction} className="cms-stock-form">
        <input name="offer_id" type="hidden" value={offer.id} />
        <label htmlFor={inputId}>Stock on hand ({offer.stockUnit})</label>
        <div className="cms-stock-controls">
          <input
            aria-label={`Stock on hand for ${offer.displayName} in ${offer.stockUnit}`}
            defaultValue={stockQuantity ?? ""}
            disabled={!tableReady || isSaving}
            id={inputId}
            min="0"
            name="stock_quantity"
            step={offer.stockUnit === "kg" ? "0.01" : "1"}
            type="number"
          />
          <button
            className="cms-secondary-button"
            disabled={!tableReady || isSaving}
            type="submit"
          >
            {isSaving ? "Saving…" : "Save stock"}
          </button>
        </div>
        {state.message && (
          <p className={state.success ? "cms-stock-message is-success" : "cms-stock-message is-error"} role={state.success ? "status" : "alert"}>
            {state.message}
          </p>
        )}
      </form>
    </article>
  );
}

export default function ProductOfferInventoryManager({
  offers,
  stockByOfferId,
  tableReady,
}: {
  offers: readonly ProductOfferDefinition[];
  stockByOfferId: ProductOfferInventory;
  tableReady: boolean;
}) {
  return (
    <section aria-labelledby="product-stock-heading" className="cms-stock-manager">
      <div className="cms-stock-manager-heading">
        <div>
          <p className="cms-eyebrow">Inventory snapshot</p>
          <h3 id="product-stock-heading">Product offer stock</h3>
          <p className="cms-section-desc">
            Set stock per listed offer. Leave a quantity blank to show “Check availability” publicly.
          </p>
        </div>
      </div>

      {!tableReady && (
        <div className="cms-migration-banner" role="alert">
          <strong>Stock setup required:</strong> Run{" "}
          <code>supabase/migrations/20261231000000_product_offer_inventory.sql</code> in
          Supabase before saving stock.
        </div>
      )}

      <div className="cms-stock-grid">
        {offers.map((offer) => (
          <ProductOfferStockRow
            key={offer.id}
            offer={offer}
            stockQuantity={stockByOfferId[offer.id] ?? null}
            tableReady={tableReady}
          />
        ))}
      </div>
    </section>
  );
}
