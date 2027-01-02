"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useRef, useState, type FormEvent } from "react";
import type { CmsProduct } from "../lib/cms";
import {
  PRODUCT_CATEGORIES,
  type ProductCategoryId,
  type ProductOfferDefinition,
} from "../lib/productOffers";

type SortableProduct = ProductOfferDefinition & {
  product: CmsProduct;
  viewCount: number;
  stockQuantity: number | null;
};

type ProductSortGridProps = {
  products: SortableProduct[];
  whatsappPhone: string;
  orderButtonLabel: string;
  detailsButtonLabel: string;
};

function formatNaira(amount: number) {
  return `₦${amount.toLocaleString("en-NG")}`;
}

function formatStockQuantity(quantity: number) {
  return new Intl.NumberFormat("en-NG", { maximumFractionDigits: 2 }).format(quantity);
}

function ProductOfferCard({
  item,
  whatsappPhone,
  orderButtonLabel,
  detailsButtonLabel,
}: {
  item: SortableProduct;
  whatsappPhone: string;
  orderButtonLabel: string;
  detailsButtonLabel: string;
}) {
  const {
    id,
    product,
    displayName,
    unitPrice,
    unitPricePerKg,
    quantityUnit,
    weights,
    priceOptions,
    image,
    stockQuantity,
    stockUnit,
  } = item;
  const [quantity, setQuantity] = useState(1);
  const [selectedWeightIndex, setSelectedWeightIndex] = useState(0);
  const [selectedPriceIndex, setSelectedPriceIndex] = useState(0);
  const selectedWeight = weights?.[selectedWeightIndex];
  const selectedPrice = priceOptions?.[selectedPriceIndex];
  const pricePerUnit = selectedPrice?.unitPrice ?? unitPrice;
  const totalPrice =
    unitPricePerKg !== undefined && weights === undefined
      ? unitPricePerKg * quantity
      : pricePerUnit === undefined
        ? undefined
        : pricePerUnit * quantity;
  const perBirdRange =
    unitPricePerKg !== undefined &&
    selectedWeight?.minKg !== undefined &&
    selectedWeight.maxKg !== undefined
      ? {
          min: selectedWeight.minKg * unitPricePerKg,
          max: selectedWeight.maxKg * unitPricePerKg,
        }
      : undefined;
  const totalBirdPriceRange = perBirdRange
    ? { min: perBirdRange.min * quantity, max: perBirdRange.max * quantity }
    : undefined;
  const calculatedTotal = totalBirdPriceRange
    ? `${formatNaira(totalBirdPriceRange.min)}–${formatNaira(totalBirdPriceRange.max)}`
    : totalPrice === undefined
      ? undefined
      : formatNaira(totalPrice);
  const quantityLabel =
    quantityUnit === "bird"
      ? `${quantity} ${quantity === 1 ? "bird" : "birds"}`
      : quantityUnit === "puppy"
        ? `${quantity} ${quantity === 1 ? "puppy" : "puppies"}`
        : `${quantity} ${quantity === 1 ? "item" : "items"}`;
  const puppyName =
    quantity === 1 ? displayName.replace("Puppies", "Puppy") : displayName;
  const orderItem =
    quantityUnit === "puppy"
      ? `${quantity} ${puppyName}`
      : `${quantityLabel} of ${displayName}`;
  const orderDetails = `${orderItem}${
    selectedWeight
      ? `, weight ${selectedWeight.label}${quantityUnit === "bird" ? " per bird" : ""}`
      : ""
  }${
    selectedPrice ? `, ${selectedPrice.label}` : ""
  }, ${
    calculatedTotal === undefined
      ? "price on request"
      : `total price ${calculatedTotal}`
  }`;

  return (
    <article className="plist-card">
      <div className="plist-card-image">
        {image || product.image ? (
          <Image
            src={image || product.image}
            alt={displayName}
            fill
            sizes="(max-width: 760px) 100vw, (max-width: 1100px) 50vw, 33vw"
            className={`plist-img${product.slug === "turkey" ? " turkey-image-crop" : ""}`}
            unoptimized={(image || product.image).startsWith("http")}
          />
        ) : (
          <div className="plist-img-placeholder" aria-hidden="true">
            {displayName}
          </div>
        )}
      </div>
      <div className="plist-card-body">
        <h2>{displayName}</h2>
        <p className="plist-stock-status">
          {stockQuantity === null
            ? "Check availability"
            : `${formatStockQuantity(stockQuantity)} ${stockUnit} in stock`}
        </p>
        {unitPricePerKg !== undefined && (
          <p className="plist-offer-price">{formatNaira(unitPricePerKg)} per kg</p>
        )}
        {weights && (
          <label className="plist-weight-select" htmlFor={`weight-${id}`}>
            <span>{quantityUnit === "bird" ? "Weight per bird" : "Available weight"}</span>
            <select
              id={`weight-${id}`}
              value={selectedWeightIndex}
              onChange={(event) => setSelectedWeightIndex(Number(event.target.value))}
            >
              {weights.map((weight, index) => (
                <option key={weight.label} value={index}>
                  {weight.label}
                </option>
              ))}
            </select>
          </label>
        )}
        {perBirdRange && (
          <p className="plist-offer-price">
            {formatNaira(perBirdRange.min)}–{formatNaira(perBirdRange.max)} per bird
          </p>
        )}
        {priceOptions && (
          <fieldset className="plist-price-options">
            <legend>Price per puppy</legend>
            {priceOptions.map((option, index) => (
              <label key={option.label}>
                <input
                  type="radio"
                  name={`price-option-${id}`}
                  checked={selectedPriceIndex === index}
                  onChange={() => setSelectedPriceIndex(index)}
                />
                <span>{option.label}</span>
                <strong>{formatNaira(option.unitPrice)}</strong>
              </label>
            ))}
          </fieldset>
        )}
        <div className="plist-quantity">
          <span className="plist-quantity-label">
            Quantity{quantityUnit === "bird" ? " (birds)" : ""}
          </span>
          <div className="plist-quantity-controls">
            <button
              type="button"
              aria-label={`Decrease ${displayName} quantity`}
              disabled={quantity <= 1}
              onClick={() => setQuantity((current) => Math.max(1, current - 1))}
            >
              −
            </button>
            <output aria-live="polite">{quantity}</output>
            <button
              type="button"
              aria-label={`Increase ${displayName} quantity`}
              onClick={() => setQuantity((current) => current + 1)}
            >
              +
            </button>
          </div>
        </div>
        <p className="plist-offer-total" aria-live="polite">
          {calculatedTotal !== undefined ? (
            <>
              Total price for {quantityLabel}: <strong>{calculatedTotal}</strong>
            </>
          ) : unitPricePerKg === undefined &&
            unitPrice === undefined &&
            priceOptions === undefined ? (
            <>
              Price: <strong>Available on enquiry</strong>
            </>
          ) : null}
        </p>
        <div className="plist-card-actions">
          <a
            href={`https://wa.me/${whatsappPhone}?text=${encodeURIComponent(
              `Hello Favosa Farms, I'd like to order ${orderDetails}.`,
            )}`}
            className="plist-btn-order"
            target="_blank"
            rel="noopener noreferrer"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              style={{ width: 14, height: 14 }}
            >
              <path
                d="M20.5 11.8a8.4 8.4 0 0 1-12.4 7.4L3 20.5l1.3-4.9A8.4 8.4 0 1 1 20.5 11.8Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M8.4 7.8c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.3.2.4.3.4.5 0 .4-.2 1-.6 1.3-.4.4-1.1.6-1.8.5-1-.1-2.3-.7-3.7-1.9-1.2-1-2.1-2.4-2.3-3.5-.2-.8 0-1.5.5-2.1Z"
                fill="currentColor"
              />
            </svg>
            {orderButtonLabel}
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProductSortGrid({
  products,
  whatsappPhone,
  orderButtonLabel,
  detailsButtonLabel,
}: ProductSortGridProps) {
  const [sortMode, setSortMode] = useState<"products" | "popular">("products");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | "all">("all");
  const [searchText, setSearchText] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const sortTriggerRef = useRef<HTMLButtonElement>(null);
  const categoryTriggerRef = useRef<HTMLButtonElement>(null);
  const matchingProducts = useMemo(() => {
    const query = appliedSearch.toLocaleLowerCase();
    if (!query) return products;

    return products.filter((item) => {
      const categoryLabel =
        PRODUCT_CATEGORIES.find((category) => category.id === item.category)?.label ?? "";
      return [item.displayName, item.product.name, item.product.summary, categoryLabel]
        .join(" ")
        .toLocaleLowerCase()
        .includes(query);
    });
  }, [appliedSearch, products]);
  const categoryCounts = useMemo(
    () =>
      PRODUCT_CATEGORIES.map((category) => ({
        ...category,
        count: matchingProducts.filter((item) => item.category === category.id).length,
      })),
    [matchingProducts],
  );
  const selectedCategoryOption = categoryCounts.find(
    (category) => category.id === selectedCategory,
  );
  const selectedCategoryLabel = selectedCategoryOption?.label ?? "All Products";
  const selectedCategoryCount =
    selectedCategory === "all" ? matchingProducts.length : selectedCategoryOption?.count ?? 0;
  const filteredProducts = useMemo(
    () =>
      selectedCategory === "all"
        ? matchingProducts
        : matchingProducts.filter((item) => item.category === selectedCategory),
    [matchingProducts, selectedCategory],
  );
  const sortedProducts = useMemo(
    () =>
      [...filteredProducts].sort((a, b) => {
        if (sortMode === "popular") {
          return (
            b.viewCount - a.viewCount ||
            a.product.display_order - b.product.display_order ||
            a.displayName.localeCompare(b.displayName)
          );
        }

        return (
          a.displayName.localeCompare(b.displayName) ||
          a.product.display_order - b.product.display_order
        );
      }),
    [filteredProducts, sortMode],
  );

  function resetSearch() {
    setSearchText("");
    setAppliedSearch("");
    setSelectedCategory("all");
    setSortMode("products");
    setSortMenuOpen(false);
    setCategoryMenuOpen(false);
  }

  function applySearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const query = searchText.trim();
    if (!query) {
      resetSearch();
      return;
    }

    setAppliedSearch(query);
    setSelectedCategory("all");
  }

  return (
  <div className="plist-browser">
    <form className="plist-toolbar" onSubmit={applySearch} role="search">
      <div className="plist-search-form">
        <input
          aria-label="Search products"
          id="plist-search"
          onChange={(event) => {
            const value = event.target.value;
            if (!value.trim()) {
              resetSearch();
            } else {
              setSearchText(value);
            }
          }}
          onKeyDown={(event) => {
            if (event.key === "Escape" && searchText) {
              event.preventDefault();
              resetSearch();
            }
          }}
          placeholder="Search products..."
          type="search"
          value={searchText}
        />
        <button type="submit">Search</button>
      </div>

      <div
        className={`nav-item plist-toolbar-dropdown ${
          categoryMenuOpen ? "nav-item--open" : ""
        }`}
        onBlur={(event) => {
          if (
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setCategoryMenuOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setCategoryMenuOpen(false);
            categoryTriggerRef.current?.focus();
          }
        }}
      >
        <button
          ref={categoryTriggerRef}
          type="button"
          className="nav-link--trigger plist-toolbar-dropdown-trigger"
          aria-expanded={categoryMenuOpen}
          aria-controls="plist-category-menu"
          onClick={() => setCategoryMenuOpen((open) => !open)}
        >
          <span className="plist-toolbar-dropdown-label">
            Category: {selectedCategoryLabel}
          </span>
          <span className="plist-category-count">{selectedCategoryCount}</span>
          <svg
            className="nav-chevron"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m2 4 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div
          id="plist-category-menu"
          className="nav-dropdown-panel plist-toolbar-dropdown-panel"
          aria-label="Product categories"
        >
          <ul className="nav-menu">
            <li>
              <button
                type="button"
                className={`nav-menu-link ${
                  selectedCategory === "all" ? "nav-menu-link--active" : ""
                }`}
                aria-pressed={selectedCategory === "all"}
                onClick={() => {
                  setSelectedCategory("all");
                  setCategoryMenuOpen(false);
                  categoryTriggerRef.current?.focus();
                }}
              >
                <span>All Products</span>
                <span className="plist-category-count">{matchingProducts.length}</span>
              </button>
            </li>
            {categoryCounts.map((category) => (
              <li key={category.id}>
                <button
                  type="button"
                  className={`nav-menu-link ${
                    selectedCategory === category.id ? "nav-menu-link--active" : ""
                  }`}
                  aria-pressed={selectedCategory === category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setCategoryMenuOpen(false);
                    categoryTriggerRef.current?.focus();
                  }}
                >
                  <span>{category.label}</span>
                  <span className="plist-category-count">{category.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div
        className={`nav-item plist-toolbar-dropdown ${
          sortMenuOpen ? "nav-item--open" : ""
        }`}
        onBlur={(event) => {
          if (
            !(event.relatedTarget instanceof Node) ||
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setSortMenuOpen(false);
          }
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            setSortMenuOpen(false);
            sortTriggerRef.current?.focus();
          }
        }}
      >
        <button
          ref={sortTriggerRef}
          type="button"
          className="nav-link--trigger plist-toolbar-dropdown-trigger"
          aria-expanded={sortMenuOpen}
          aria-controls="plist-sort-menu"
          onClick={() => setSortMenuOpen((open) => !open)}
        >
          Sort by: {sortMode === "products" ? "Products A–Z" : "Popular"}
          <svg
            className="nav-chevron"
            viewBox="0 0 12 12"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="m2 4 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <div
          id="plist-sort-menu"
          className="nav-dropdown-panel plist-toolbar-dropdown-panel"
          aria-label="Sort options"
        >
          <ul className="nav-menu">
            <li>
              <button
                type="button"
                className={`nav-menu-link ${
                  sortMode === "products" ? "nav-menu-link--active" : ""
                }`}
                aria-pressed={sortMode === "products"}
                onClick={() => {
                  setSortMode("products");
                  setSortMenuOpen(false);
                  sortTriggerRef.current?.focus();
                }}
              >
                Products A–Z
              </button>
            </li>
            <li>
              <button
                type="button"
                className={`nav-menu-link ${
                  sortMode === "popular" ? "nav-menu-link--active" : ""
                }`}
                aria-pressed={sortMode === "popular"}
                onClick={() => {
                  setSortMode("popular");
                  setSortMenuOpen(false);
                  sortTriggerRef.current?.focus();
                }}
              >
                Popular
              </button>
            </li>
          </ul>
        </div>
      </div>
    </form>

    <div className="plist-product-results">
      {sortedProducts.length > 0 ? (
        <div className="plist-grid">
          {sortedProducts.map((item) => (
            <ProductOfferCard
              key={item.id}
              item={item}
              whatsappPhone={whatsappPhone}
              orderButtonLabel={orderButtonLabel}
              detailsButtonLabel={detailsButtonLabel}
            />
          ))}
        </div>
      ) : (
        <p className="plist-empty-results" role="status">
          No products match this search and category.
        </p>
      )}
    </div>
  </div>
);
}
