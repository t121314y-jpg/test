import React, { useState } from 'react';
import { Search, Plus, Eye, Package } from 'lucide-react';
import { Product } from '../types/shop';
import { formatCurrencyTHB } from '../utils/shopLogic';

interface ProductGridProps {
  products: Product[];
  categories: string[];
  selectedCategory: string;
  searchQuery: string;
  onSelectCategory: (category: string) => void;
  onSearchChange: (query: string) => void;
  onOpenDetail: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

const ProductImageWithFallback: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] to-[#E3EBE4] p-4 text-center text-[#556B5B]">
        <Package className="h-10 w-10 mb-2 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
};

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  categories,
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onOpenDetail,
  onQuickAdd,
}) => {
  return (
    <section id="catalog" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Section Header & Search */}
      <div className="flex flex-col gap-5 border-b border-[#E3DFD7] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#1E2620] sm:text-3xl">หมวดหมู่และสินค้าทั้งหมด</h2>
          <p className="mt-1.5 text-sm text-[#4A554C]">
            เลือกสูตรสบู่ที่เหมาะกับสภาพผิวของคุณ · คละสูตรได้ ราคาเดียวก้อนละ 49 บาท
          </p>
        </div>

        <div className="w-full lg:w-80">
          <label htmlFor="product-search" className="sr-only">
            ค้นหาสูตรสบู่
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B766D]"
              aria-hidden="true"
            />
            <input
              id="product-search"
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ค้นหาสูตรสบู่ เช่น มะเขือเทศ, กาแฟ..."
              className="w-full rounded-lg border border-[#D4CFC4] bg-white py-2.5 pl-10 pr-4 text-sm text-[#1E2620] placeholder:text-[#8B948C] focus:border-[#2D4A36] focus:outline-none focus:ring-2 focus:ring-[#2D4A36]/15"
            />
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="mt-6 flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="กรองตามหมวดหมู่ผิว"
      >
        {categories.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectCategory(category)}
              className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#2D4A36] text-white shadow-sm'
                  : 'bg-[#EFECE6] text-[#4A554C] hover:bg-[#E4E0D6] hover:text-[#1E2620]'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Product Cards Grid */}
      {products.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-[#E3DFD7] bg-white p-10 text-center">
          <p className="text-base font-medium text-[#1E2620]">ไม่พบสินค้าที่ตรงกับคำค้นหาของคุณ</p>
          <p className="mt-1 text-sm text-[#6B766D]">
            ลองเปลี่ยนคำค้นหา หรือเลือกดูสินค้าทั้งหมดทุกหมวดหมู่
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('ทั้งหมด');
              onSearchChange('');
            }}
            className="mt-4 rounded-lg bg-[#2D4A36] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#233B2B] transition-colors cursor-pointer"
          >
            แสดงสินค้าทั้งหมด
          </button>
        </div>
      ) : (
        <div
          data-testid="product-grid"
          className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {products.map((product) => {
            const inStock = product.stock > 0;
            return (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E3DFD7] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                {/* Image container */}
                <button
                  type="button"
                  onClick={() => onOpenDetail(product)}
                  aria-label={`ดูรายละเอียด ${product.name}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F2EB] text-left cursor-pointer"
                >
                  <ProductImageWithFallback src={product.image} alt={product.name} />
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  {/* Unboxed quiet metadata */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#556B5B]">
                    <span className="truncate">{product.category}</span>
                    <span className="shrink-0 tabular-nums">
                      {inStock ? `พร้อมส่ง (${product.stock})` : 'สินค้าหมด'}
                    </span>
                  </div>

                  <h3 className="mt-2 text-base font-semibold text-[#1E2620] line-clamp-1">
                    {product.name}
                  </h3>

                  <p className="mt-1.5 text-xs leading-relaxed text-[#5F6961] line-clamp-2">
                    {product.description}
                  </p>

                  <div className="mt-auto pt-4">
                    <div className="flex items-baseline justify-between border-t border-[#EFECE6] pt-3">
                      <div>
                        <span className="text-lg font-bold text-[#A8385D] tabular-nums">
                          {formatCurrencyTHB(product.price)}
                        </span>
                        <span className="ml-1.5 text-xs text-[#6B766D]">/ {product.weight}</span>
                      </div>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenDetail(product)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4CFC4] bg-white px-3 py-2 text-xs font-medium text-[#1E2620] hover:bg-[#F5F2EB] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>รายละเอียด</span>
                      </button>
                      <button
                        type="button"
                        disabled={!inStock}
                        onClick={() => onQuickAdd(product)}
                        aria-label={`เพิ่ม ${product.name} ลงตะกร้า`}
                        className={`inline-flex items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap ${
                          inStock
                            ? 'bg-[#2D4A36] hover:bg-[#233B2B] cursor-pointer'
                            : 'bg-[#A6B0A8] cursor-not-allowed'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{inStock ? 'ใส่ตะกร้า' : 'หมดชั่วคราว'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
