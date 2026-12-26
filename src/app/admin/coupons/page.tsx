"use client";

import { useState, useEffect, useCallback } from "react";
import type {
  Coupon,
  CouponComputedStatus,
  CouponDiscountType,
  CouponRedemption,
  CouponScope,
  Product,
  Category,
} from "@/lib/types";
import {
  Plus,
  Search,
  Edit3,
  Trash2,
  History,
  Power,
  X,
  TicketPercent,
  Check,
} from "lucide-react";
import styles from "./coupons.module.css";

interface CouponWithStatus extends Coupon {
  computedStatus: CouponComputedStatus;
}

interface CouponFormState {
  code: string;
  description: string;
  discountType: CouponDiscountType;
  discountValue: string;
  minCartValue: string;
  maxDiscountAmount: string;
  startDate: string;
  expiryDate: string;
  totalUsageLimit: string;
  perCustomerLimit: string;
  scope: CouponScope;
  applicableProductIds: string[];
  applicableCategorySlugs: string[];
  isActive: boolean;
}

function getTodayDateString(): string {
  const d = new Date();
  return d.toISOString().slice(0, 10);
}

function getDefaultExpiryString(): string {
  const d = new Date(Date.now() + 30 * 86400000);
  return d.toISOString().slice(0, 10);
}

const emptyForm = (): CouponFormState => ({
  code: "",
  description: "",
  discountType: "percentage",
  discountValue: "10",
  minCartValue: "0",
  maxDiscountAmount: "",
  startDate: getTodayDateString(),
  expiryDate: getDefaultExpiryString(),
  totalUsageLimit: "",
  perCustomerLimit: "1",
  scope: "all",
  applicableProductIds: [],
  applicableCategorySlugs: [],
  isActive: true,
});

export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<CouponWithStatus[]>([]);
  const [redemptions, setRedemptions] = useState<CouponRedemption[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [statusFilter, setStatusFilter] = useState<"All" | CouponComputedStatus>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Create/Edit Modal
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<CouponFormState>(emptyForm());
  const [formError, setFormError] = useState("");

  // History Modal
  const [historyCoupon, setHistoryCoupon] = useState<CouponWithStatus | null>(null);

  const showNotice = (type: "success" | "error", text: string) => {
    setNotice({ type, text });
    setTimeout(() => setNotice(null), 4000);
  };

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const [cpnRes, prodRes, catRes] = await Promise.all([
        fetch("/api/coupons"),
        fetch("/api/products"),
        fetch("/api/categories"),
      ]);
      const [cpnData, prodData, catData] = await Promise.all([
        cpnRes.json(),
        prodRes.json(),
        catRes.json(),
      ]);

      if (cpnData.success) {
        setCoupons(cpnData.coupons || []);
        setRedemptions(cpnData.redemptions || []);
      }
      if (prodData.success) {
        setProducts(prodData.products || []);
      }
      if (catData.success) {
        setCategories(catData.categories || []);
      }
    } catch (err) {
      console.error("Failed to load coupons:", err);
      showNotice("error", "Failed to load coupon data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(emptyForm());
    setFormError("");
    setModalOpen(true);
  };

  const openEditModal = (coupon: CouponWithStatus) => {
    setEditingId(coupon.id);
    setForm({
      code: coupon.code,
      description: coupon.description || "",
      discountType: coupon.discountType,
      discountValue: String(coupon.discountValue ?? 0),
      minCartValue: String(coupon.minCartValue ?? 0),
      maxDiscountAmount: coupon.maxDiscountAmount ? String(coupon.maxDiscountAmount) : "",
      startDate: coupon.startDate?.slice(0, 10) || getTodayDateString(),
      expiryDate: coupon.expiryDate?.slice(0, 10) || getDefaultExpiryString(),
      totalUsageLimit: coupon.totalUsageLimit ? String(coupon.totalUsageLimit) : "",
      perCustomerLimit: coupon.perCustomerLimit ? String(coupon.perCustomerLimit) : "",
      scope: coupon.scope || "all",
      applicableProductIds: coupon.applicableProductIds || [],
      applicableCategorySlugs: coupon.applicableCategorySlugs || [],
      isActive: coupon.isActive,
    });
    setFormError("");
    setModalOpen(true);
  };

  const toggleProductSelection = (productId: string) => {
    setForm((prev) => {
      const exists = prev.applicableProductIds.includes(productId);
      return {
        ...prev,
        applicableProductIds: exists
          ? prev.applicableProductIds.filter((id) => id !== productId)
          : [...prev.applicableProductIds, productId],
      };
    });
  };

  const toggleCategorySelection = (slug: string) => {
    setForm((prev) => {
      const exists = prev.applicableCategorySlugs.includes(slug);
      return {
        ...prev,
        applicableCategorySlugs: exists
          ? prev.applicableCategorySlugs.filter((s) => s !== slug)
          : [...prev.applicableCategorySlugs, slug],
      };
    });
  };

  const handleSaveCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    setSaving(true);

    const payload = {
      code: form.code.trim().toUpperCase(),
      description: form.description.trim(),
      discountType: form.discountType,
      discountValue: form.discountType === "free_shipping" ? 0 : Number(form.discountValue || 0),
      minCartValue: Number(form.minCartValue || 0),
      maxDiscountAmount:
        form.discountType === "percentage" && form.maxDiscountAmount.trim() !== ""
          ? Number(form.maxDiscountAmount)
          : null,
      startDate: form.startDate,
      expiryDate: form.expiryDate,
      totalUsageLimit: form.totalUsageLimit.trim() !== "" ? Number(form.totalUsageLimit) : null,
      perCustomerLimit: form.perCustomerLimit.trim() !== "" ? Number(form.perCustomerLimit) : null,
      scope: form.scope,
      applicableProductIds: form.scope === "products" ? form.applicableProductIds : [],
      applicableCategorySlugs: form.scope === "categories" ? form.applicableCategorySlugs : [],
      isActive: form.isActive,
    };

    try {
      const url = editingId ? `/api/coupons/${editingId}` : "/api/coupons";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setFormError(data.error || "Could not save coupon.");
        return;
      }

      setModalOpen(false);
      await loadData();
      showNotice(
        "success",
        editingId
          ? `Coupon ${data.coupon.code} updated successfully.`
          : `Coupon ${data.coupon.code} created successfully.`
      );
    } catch {
      setFormError("Network error while saving coupon.");
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (coupon: CouponWithStatus) => {
    try {
      const res = await fetch(`/api/coupons/${coupon.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: !coupon.isActive }),
      });
      const data = await res.json();
      if (data.success) {
        await loadData();
        showNotice(
          "success",
          `Coupon ${coupon.code} ${!coupon.isActive ? "activated" : "deactivated"}.`
        );
      } else {
        showNotice("error", data.error || "Failed to toggle coupon.");
      }
    } catch {
      showNotice("error", "Failed to update coupon status.");
    }
  };

  const handleDeleteCoupon = async (coupon: CouponWithStatus) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete coupon "${coupon.code}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/coupons/${coupon.id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        await loadData();
        showNotice("success", `Coupon ${coupon.code} deleted.`);
      } else {
        showNotice("error", data.error || "Failed to delete coupon.");
      }
    } catch {
      showNotice("error", "Failed to delete coupon.");
    }
  };

  const filteredCoupons = coupons.filter((c) => {
    if (statusFilter !== "All" && c.computedStatus !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        c.code.toLowerCase().includes(q) ||
        (c.description || "").toLowerCase().includes(q)
      );
    }
    return true;
  });

  const activeCount = coupons.filter((c) => c.computedStatus === "Active").length;
  const scheduledCount = coupons.filter((c) => c.computedStatus === "Scheduled").length;
  const totalRedemptions = redemptions.length;

  const getStatusClass = (status: CouponComputedStatus) => {
    switch (status) {
      case "Active":
        return styles.statusActive;
      case "Scheduled":
        return styles.statusScheduled;
      case "Expired":
        return styles.statusExpired;
      default:
        return styles.statusDisabled;
    }
  };

  const formatDiscount = (c: Coupon) => {
    if (c.discountType === "percentage") {
      return `${c.discountValue}% OFF${c.maxDiscountAmount ? ` (up to ₹${c.maxDiscountAmount.toLocaleString("en-IN")})` : ""}`;
    }
    if (c.discountType === "fixed") {
      return `₹${c.discountValue.toLocaleString("en-IN")} OFF`;
    }
    return "Free Shipping";
  };

  const formatScope = (c: Coupon) => {
    if (c.scope === "products") {
      return `${c.applicableProductIds?.length || 0} selected product(s)`;
    }
    if (c.scope === "categories") {
      return `${c.applicableCategorySlugs?.length || 0} selected categor(y/ies)`;
    }
    return "Entire Order";
  };

  const couponRedemptionList = historyCoupon
    ? redemptions.filter((r) => r.couponId === historyCoupon.id)
    : [];

  return (
    <div className={styles.page}>
      <div className={styles.headerRow}>
        <div>
          <h1 className={styles.title}>Coupon &amp; Discount Management</h1>
          <p className={styles.subtitle}>
            Create and manage percentage, fixed amount, and free shipping coupons with server-side validation and redemption tracking.
          </p>
        </div>
        <button type="button" onClick={openCreateModal} className={styles.primaryBtn} id="btn-new-coupon">
          <Plus size={16} />
          <span>Create Coupon</span>
        </button>
      </div>

      {notice && (
        <div className={notice.type === "success" ? styles.noticeSuccess : styles.noticeError}>
          {notice.text}
        </div>
      )}

      {/* Summary Stats */}
      <div className={styles.statsGrid}>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Coupons</span>
          <span className={styles.statValue}>{coupons.length}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Active Now</span>
          <span className={styles.statValue} style={{ color: "#15803d" }}>{activeCount}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Scheduled</span>
          <span className={styles.statValue} style={{ color: "#1d4ed8" }}>{scheduledCount}</span>
        </div>
        <div className={styles.statCard}>
          <span className={styles.statLabel}>Total Redemptions</span>
          <span className={styles.statValue}>{totalRedemptions}</span>
        </div>
      </div>

      {/* Filters & Search */}
      <div className={styles.toolbar}>
        <div className={styles.filterTabs}>
          {(["All", "Active", "Scheduled", "Expired", "Disabled"] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`${styles.filterBtn} ${statusFilter === status ? styles.filterBtnActive : ""}`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className={styles.searchBox}>
          <Search size={15} color="#64748b" />
          <input
            type="text"
            className={styles.searchInput}
            placeholder="Search coupon code or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Coupons Table */}
      <div className={styles.card}>
        {loading ? (
          <div className={styles.emptyState}>Loading coupons...</div>
        ) : filteredCoupons.length === 0 ? (
          <div className={styles.emptyState}>
            <TicketPercent size={36} color="#94a3b8" style={{ marginBottom: "0.75rem" }} />
            <p style={{ margin: "0 0 0.5rem", fontWeight: 600, color: "#1e293b" }}>
              {coupons.length === 0 ? "No coupons created yet" : "No matching coupons found"}
            </p>
            <p style={{ margin: 0, fontSize: "0.85rem" }}>
              Click &ldquo;Create Coupon&rdquo; to set up your first discount campaign.
            </p>
          </div>
        ) : (
          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Discount</th>
                  <th>Rules &amp; Scope</th>
                  <th>Validity</th>
                  <th>Usage</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredCoupons.map((coupon) => (
                  <tr key={coupon.id}>
                    <td>
                      <span className={styles.codePill}>{coupon.code}</span>
                      {coupon.description && (
                        <div style={{ fontSize: "0.76rem", color: "#64748b", marginTop: "0.35rem", maxWidth: "220px" }}>
                          {coupon.description}
                        </div>
                      )}
                    </td>
                    <td>
                      <strong>{formatDiscount(coupon)}</strong>
                      {coupon.minCartValue > 0 && (
                        <div style={{ fontSize: "0.76rem", color: "#64748b", marginTop: "0.2rem" }}>
                          Min cart: ₹{coupon.minCartValue.toLocaleString("en-IN")}
                        </div>
                      )}
                    </td>
                    <td>
                      <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#334155" }}>
                        {formatScope(coupon)}
                      </div>
                      {coupon.perCustomerLimit ? (
                        <div style={{ fontSize: "0.75rem", color: "#64748b" }}>
                          Limit: {coupon.perCustomerLimit}/customer
                        </div>
                      ) : null}
                    </td>
                    <td style={{ whiteSpace: "nowrap", fontSize: "0.8rem" }}>
                      <div>From: {coupon.startDate?.slice(0, 10)}</div>
                      <div style={{ color: "#64748b" }}>To: {coupon.expiryDate?.slice(0, 10)}</div>
                    </td>
                    <td style={{ whiteSpace: "nowrap" }}>
                      <strong>{coupon.usageCount || 0}</strong>
                      <span style={{ color: "#64748b" }}>
                        {" "}/ {coupon.totalUsageLimit ? coupon.totalUsageLimit : "∞"}
                      </span>
                    </td>
                    <td>
                      <span className={`${styles.statusBadge} ${getStatusClass(coupon.computedStatus)}`}>
                        {coupon.computedStatus}
                      </span>
                    </td>
                    <td>
                      <div className={styles.actionsCell}>
                        <button
                          type="button"
                          onClick={() => openEditModal(coupon)}
                          className={styles.iconBtn}
                          title="Edit coupon"
                        >
                          <Edit3 size={13} />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleToggleActive(coupon)}
                          className={styles.iconBtn}
                          title={coupon.isActive ? "Disable coupon" : "Activate coupon"}
                        >
                          <Power size={13} />
                          <span>{coupon.isActive ? "Disable" : "Enable"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setHistoryCoupon(coupon)}
                          className={styles.iconBtn}
                          title="View redemption history"
                        >
                          <History size={13} />
                          <span>History</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteCoupon(coupon)}
                          className={`${styles.iconBtn} ${styles.dangerBtn}`}
                          title="Delete coupon"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Create / Edit Coupon Modal */}
      {modalOpen && (
        <div className={styles.modalOverlay} onClick={() => setModalOpen(false)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>
                {editingId ? "Edit Coupon" : "Create New Coupon"}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className={styles.closeBtn} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <form id="coupon-form" onSubmit={handleSaveCoupon} className={styles.modalBody}>
              {formError && <div className={styles.noticeError}>{formError}</div>}

              <div className={styles.formGrid}>
                <div className={styles.field}>
                  <label className={styles.label}>Coupon Code *</label>
                  <input
                    type="text"
                    required
                    className={styles.input}
                    placeholder="e.g. FESTIVE10"
                    value={form.code}
                    onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Discount Type *</label>
                  <select
                    className={styles.select}
                    value={form.discountType}
                    onChange={(e) =>
                      setForm({ ...form, discountType: e.target.value as CouponDiscountType })
                    }
                  >
                    <option value="percentage">Percentage Discount (%)</option>
                    <option value="fixed">Fixed Amount Discount (₹)</option>
                    <option value="free_shipping">Free Shipping</option>
                  </select>
                </div>

                {form.discountType !== "free_shipping" && (
                  <div className={styles.field}>
                    <label className={styles.label}>
                      {form.discountType === "percentage" ? "Discount Percentage (1–100) *" : "Discount Amount (₹) *"}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={form.discountType === "percentage" ? "100" : undefined}
                      step="1"
                      required
                      className={styles.input}
                      value={form.discountValue}
                      onChange={(e) => setForm({ ...form, discountValue: e.target.value })}
                    />
                  </div>
                )}

                {form.discountType === "percentage" && (
                  <div className={styles.field}>
                    <label className={styles.label}>Max Discount Cap (₹, Optional)</label>
                    <input
                      type="number"
                      min="0"
                      step="1"
                      className={styles.input}
                      placeholder="Leave empty for no cap"
                      value={form.maxDiscountAmount}
                      onChange={(e) => setForm({ ...form, maxDiscountAmount: e.target.value })}
                    />
                  </div>
                )}

                <div className={styles.field}>
                  <label className={styles.label}>Minimum Cart Value (₹)</label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    className={styles.input}
                    value={form.minCartValue}
                    onChange={(e) => setForm({ ...form, minCartValue: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Start Date *</label>
                  <input
                    type="date"
                    required
                    className={styles.input}
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Expiry Date *</label>
                  <input
                    type="date"
                    required
                    className={styles.input}
                    value={form.expiryDate}
                    onChange={(e) => setForm({ ...form, expiryDate: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Total Usage Limit (Optional)</label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    className={styles.input}
                    placeholder="Unlimited"
                    value={form.totalUsageLimit}
                    onChange={(e) => setForm({ ...form, totalUsageLimit: e.target.value })}
                  />
                </div>

                <div className={styles.field}>
                  <label className={styles.label}>Per-Customer Limit (Optional)</label>
                  <input
                    type="number"
                    min="1"
                    step="1"
                    className={styles.input}
                    placeholder="Unlimited"
                    value={form.perCustomerLimit}
                    onChange={(e) => setForm({ ...form, perCustomerLimit: e.target.value })}
                  />
                </div>

                <div className={`${styles.field} ${styles.fullWidth}`}>
                  <label className={styles.label}>Description (Optional)</label>
                  <input
                    type="text"
                    className={styles.input}
                    placeholder="Internal note or campaign description"
                    value={form.description}
                    onChange={(e) => setForm({ ...form, description: e.target.value })}
                  />
                </div>

                <div className={`${styles.field} ${styles.fullWidth}`}>
                  <label className={styles.label}>Apply Coupon To</label>
                  <select
                    className={styles.select}
                    value={form.scope}
                    onChange={(e) => setForm({ ...form, scope: e.target.value as CouponScope })}
                  >
                    <option value="all">Entire Order (All Products)</option>
                    <option value="categories">Selected Categories Only</option>
                    <option value="products">Selected Products Only</option>
                  </select>
                </div>

                {form.scope === "categories" && (
                  <div className={`${styles.field} ${styles.fullWidth}`}>
                    <label className={styles.label}>
                      Select Eligible Categories ({form.applicableCategorySlugs.length} selected)
                    </label>
                    <div className={styles.scopePicker}>
                      {categories.map((cat) => (
                        <label key={cat.id} className={styles.checkboxRow}>
                          <input
                            type="checkbox"
                            checked={form.applicableCategorySlugs.includes(cat.slug)}
                            onChange={() => toggleCategorySelection(cat.slug)}
                          />
                          <span>{cat.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                {form.scope === "products" && (
                  <div className={`${styles.field} ${styles.fullWidth}`}>
                    <label className={styles.label}>
                      Select Eligible Products ({form.applicableProductIds.length} selected)
                    </label>
                    <div className={styles.scopePicker}>
                      {products.map((prod) => (
                        <label key={prod.id} className={styles.checkboxRow}>
                          <input
                            type="checkbox"
                            checked={form.applicableProductIds.includes(prod.id)}
                            onChange={() => toggleProductSelection(prod.id)}
                          />
                          <span>{prod.name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div className={`${styles.field} ${styles.fullWidth}`}>
                  <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.875rem", fontWeight: 600, color: "var(--navy, #123456)", cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={form.isActive}
                      onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                    />
                    <span>Coupon is Active (uncheck to disable)</span>
                  </label>
                </div>
              </div>
            </form>

            <div className={styles.modalFooter}>
              <button type="button" onClick={() => setModalOpen(false)} className={styles.secondaryBtn}>
                Cancel
              </button>
              <button type="submit" form="coupon-form" disabled={saving} className={styles.primaryBtn}>
                <Check size={15} />
                <span>{saving ? "Saving..." : editingId ? "Update Coupon" : "Create Coupon"}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Redemption History Modal */}
      {historyCoupon && (
        <div className={styles.modalOverlay} onClick={() => setHistoryCoupon(null)}>
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <h2 className={styles.modalTitle}>
                Redemption History — {historyCoupon.code}
              </h2>
              <button type="button" onClick={() => setHistoryCoupon(null)} className={styles.closeBtn} aria-label="Close">
                <X size={20} />
              </button>
            </div>
            <div className={styles.modalBody}>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", fontSize: "0.85rem", color: "#475569" }}>
                <span><strong>Total Uses:</strong> {historyCoupon.usageCount || 0}</span>
                <span><strong>Limit:</strong> {historyCoupon.totalUsageLimit || "Unlimited"}</span>
                <span><strong>Discount:</strong> {formatDiscount(historyCoupon)}</span>
              </div>

              {couponRedemptionList.length === 0 ? (
                <div className={styles.emptyState} style={{ padding: "2rem 1rem" }}>
                  No redemptions recorded for this coupon yet.
                </div>
              ) : (
                <div className={styles.tableWrapper}>
                  <table className={styles.table} style={{ minWidth: "520px" }}>
                    <thead>
                      <tr>
                        <th>Order ID</th>
                        <th>Customer</th>
                        <th>Subtotal</th>
                        <th>Discount</th>
                        <th>Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {couponRedemptionList.map((r) => (
                        <tr key={r.id}>
                          <td style={{ fontFamily: "monospace", fontWeight: 600 }}>{r.orderId || "—"}</td>
                          <td>
                            <div>{r.customerName || "Customer"}</div>
                            <div style={{ fontSize: "0.74rem", color: "#64748b" }}>{r.customerIdentifier}</div>
                          </td>
                          <td>₹{r.orderSubtotal.toLocaleString("en-IN")}</td>
                          <td style={{ color: "#15803d", fontWeight: 700 }}>
                            {r.freeShipping ? "Free Shipping" : `−₹${r.discountAmount.toLocaleString("en-IN")}`}
                          </td>
                          <td style={{ fontSize: "0.78rem", color: "#64748b" }}>
                            {new Date(r.redeemedAt).toLocaleString("en-IN")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
            <div className={styles.modalFooter}>
              <button type="button" onClick={() => setHistoryCoupon(null)} className={styles.secondaryBtn}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
