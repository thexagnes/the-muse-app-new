import React, { useState, useEffect } from "react";
import { Plus, Edit2, Trash2, Search, Camera, X, Star } from "lucide-react";

export default function MuseApp() {
  const [items, setItems] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("in-use");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterRating, setFilterRating] = useState("All");

  const initialFormState = {
    id: "",
    name: "",
    brand: "",
    category: "【護膚】精華",
    price: "",
    shadeScent: "",
    season: "四季",
    openDate: "",
    expiryDate: "",
    notes: "",
    image: null,
    status: "in-use",
    rating: 0,
    repurchase: null,
  };

  const [formData, setFormData] = useState(initialFormState);

  const categories = [
    "【護膚】卸妝",
    "【護膚】潔面",
    "【護膚】化妝水",
    "【護膚】精華",
    "【護膚】面霜/乳液",
    "【護膚】眼霜",
    "【護膚】防曬",
    "【護膚】面膜",
    "【底妝】妝前乳/隔離",
    "【底妝】粉底液/霜",
    "【底妝】遮瑕",
    "【底妝】碎粉/粉餅",
    "【眼妝】眼影",
    "【眼妝】眼線",
    "【眼妝】睫毛液",
    "【眼妝】眉妝",
    "【唇妝】唇膏",
    "【唇妝】唇釉/唇彩",
    "【唇妝】潤唇膏",
    "【彩妝】胭脂",
    "【彩妝】光影",
    "【彩妝】修容",
    "【其他】香水",
    "【其他】身體護理",
    "【其他】護髮",
    "【其他】化妝工具",
    "其他",
  ];
  const seasons = ["四季", "春季", "夏季", "秋季", "冬季"];

  useEffect(() => {
    try {
      const saved = localStorage.getItem("muse_v1");
      if (saved) setItems(JSON.parse(saved));
    } catch (e) {
      console.warn("載入失敗", e);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("muse_v1", JSON.stringify(items));
    } catch (e) {
      console.warn("儲存失敗", e);
    }
  }, [items]);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () =>
        setFormData({ ...formData, image: reader.result });
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.id) {
      setItems(
        items.map((item) => (item.id === formData.id ? formData : item))
      );
    } else {
      setItems([...items, { ...formData, id: Date.now().toString() }]);
    }
    setIsModalOpen(false);
    setFormData(initialFormState);
  };

  const editItem = (item) => {
    setFormData(item);
    setIsModalOpen(true);
  };

  const deleteItem = (id) => {
    if (window.confirm("確定要刪除？")) {
      setItems(items.filter((item) => item.id !== id));
    }
  };

  const changeStatus = (item, newStatus) => {
    if (newStatus === "evaluated") {
      setFormData({ ...item, status: newStatus });
      setIsModalOpen(true);
    } else {
      setItems(
        items.map((i) => (i.id === item.id ? { ...i, status: newStatus } : i))
      );
    }
  };

  const checkExpiry = (dateString) => {
    if (!dateString) return null;
    const expiry = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(expiry - today);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (expiry < today) return { status: "expired", text: "已過期" };
    if (diffDays <= 30) return { status: "warning", text: `餘 ${diffDays} 日` };
    return null;
  };

  const filteredItems = items.filter((item) => {
    const matchTab = item.status === activeTab;
    const matchSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.brand &&
        item.brand.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchCategory =
      filterCategory === "All" || item.category === filterCategory;
    const matchRating =
      filterRating === "All" ||
      (item.rating && item.rating.toString() === filterRating);

    return matchTab && matchSearch && matchCategory && matchRating;
  });

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 font-sans pb-20 selection:bg-amber-200">
      {/* 高雅簡約 Header - 字體設計升級版 */}
      <header className="bg-stone-50 border-b border-stone-200 py-6 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex justify-between items-center px-4 md:px-6">
          {/* Logo Lockup 設計 */}
          <div className="flex flex-col">
            <div className="flex items-baseline">
              <h1 className="text-3xl font-serif font-light tracking-widest text-amber-900 uppercase">
                Muse
              </h1>
              {/* 美學句號 (The Beauty Dot) */}
              <span className="w-1.5 h-1.5 bg-amber-900 rounded-full ml-1 mb-1"></span>
            </div>
            {/* 雜誌感副標題更新為 Personal Beauty Archive */}
            <span className="text-[10px] font-sans font-light tracking-widest text-stone-400 uppercase mt-1">
              Personal Beauty Archive
            </span>
          </div>

          <button
            onClick={() => {
              setFormData({ ...initialFormState, status: activeTab });
              setIsModalOpen(true);
            }}
            className="bg-amber-900 text-stone-50 px-5 py-2 rounded-none flex items-center gap-2 text-xs font-light tracking-wider hover:bg-amber-800 transition shadow-sm"
          >
            <Plus size={14} /> 新增
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-4 md:p-6 mt-4">
        {/* Tabs - 簡約線條設計 */}
        <div className="flex border-b border-stone-200 mb-8">
          {[
            { id: "wishlist", label: "WISHLIST" },
            { id: "in-use", label: "COLLECTION" },
            { id: "evaluated", label: "BLACKLIST" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 py-3 text-xs tracking-widest font-light transition-all duration-300 ${
                activeTab === tab.id
                  ? "border-b-2 border-amber-900 text-amber-900"
                  : "text-stone-400 hover:text-stone-600"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 搜尋與篩選 */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search
              className="absolute left-0 top-2 text-stone-400"
              size={16}
            />
            <input
              type="text"
              placeholder="搜尋名稱或品牌..."
              className="w-full pl-8 pr-4 py-2 bg-transparent border-b border-stone-300 text-sm font-light focus:outline-none focus:border-amber-900 transition-colors"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="py-2 bg-transparent border-b border-stone-300 text-sm font-light focus:outline-none focus:border-amber-900 text-stone-600 md:w-48"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="All">所有分類</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {activeTab === "evaluated" && (
            <select
              className="py-2 bg-transparent border-b border-stone-300 text-sm font-light focus:outline-none focus:border-amber-900 text-stone-600 md:w-36"
              value={filterRating}
              onChange={(e) => setFilterRating(e.target.value)}
            >
              <option value="All">所有星級</option>
              <option value="5">5 星</option>
              <option value="4">4 星</option>
              <option value="3">3 星及以下</option>
            </select>
          )}
        </div>

        {/* 產品列表 */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-24 text-stone-400 font-light tracking-wider text-sm">
            <p>沒有找到任何紀錄。</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => {
              const expiryWarning = checkExpiry(item.expiryDate);

              return (
                <div
                  key={item.id}
                  className="bg-white p-6 shadow-sm border border-stone-100 flex flex-col relative group hover:border-amber-200 transition-colors"
                >
                  <button
                    onClick={() => editItem(item)}
                    className="absolute top-4 right-4 p-2 text-stone-300 hover:text-amber-900 transition"
                  >
                    <Edit2 size={14} />
                  </button>

                  <div className="flex gap-5 mb-5">
                    <div className="w-20 h-24 flex-shrink-0 bg-stone-50 flex items-center justify-center border border-stone-100">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Camera size={20} className="text-stone-200" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0 pr-6 pt-1">
                      <p className="text-xs text-stone-400 tracking-wider uppercase mb-1 truncate">
                        {item.brand || "UNKNOWN"}
                      </p>
                      <h3 className="font-serif text-lg text-stone-800 truncate mb-3">
                        {item.name}
                      </h3>

                      <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] tracking-wider border border-amber-900 text-amber-900 px-2 py-0.5">
                          {item.category.replace("【", "").replace("】", " ")}
                        </span>
                        {item.price && (
                          <span className="text-[10px] tracking-wider bg-stone-100 text-stone-500 px-2 py-0.5">
                            ${item.price}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-stone-500 space-y-2 mb-5 font-light">
                    {item.shadeScent && (
                      <p>
                        <span className="text-stone-400">色號/香調：</span>{" "}
                        {item.shadeScent}
                      </p>
                    )}
                    <div className="flex justify-between">
                      <p>
                        <span className="text-stone-400">季節：</span>{" "}
                        {item.season}
                      </p>
                      {item.openDate && (
                        <p>
                          <span className="text-stone-400">開箱：</span>{" "}
                          {item.openDate}
                        </p>
                      )}
                    </div>
                    {item.expiryDate && (
                      <p
                        className={`flex items-center gap-1.5 ${
                          expiryWarning ? "text-red-800" : ""
                        }`}
                      >
                        <span className="text-stone-400">到期：</span>{" "}
                        {item.expiryDate}
                        {expiryWarning && (
                          <span className="text-[10px] border border-red-800 px-1">
                            {expiryWarning.text}
                          </span>
                        )}
                      </p>
                    )}
                  </div>

                  {item.status === "evaluated" && (
                    <div className="mb-5 flex items-center justify-between border-t border-b border-stone-100 py-3">
                      <div className="flex text-amber-900 gap-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={14}
                            fill={i < item.rating ? "currentColor" : "none"}
                            strokeWidth={1.5}
                          />
                        ))}
                      </div>
                      <div className="text-xs font-light tracking-wider">
                        {item.repurchase === "yes" ? (
                          <span className="text-amber-900">會回購</span>
                        ) : item.repurchase === "no" ? (
                          <span className="text-stone-400">不再買</span>
                        ) : null}
                      </div>
                    </div>
                  )}

                  {item.notes && (
                    <div className="text-xs text-stone-500 font-light leading-relaxed mb-5 line-clamp-2">
                      "{item.notes}"
                    </div>
                  )}

                  <div className="mt-auto pt-4 flex justify-between items-center">
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-stone-300 hover:text-red-800 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>

                    <div className="flex gap-2">
                      {item.status === "wishlist" && (
                        <button
                          onClick={() => changeStatus(item, "in-use")}
                          className="text-[10px] tracking-wider uppercase bg-amber-900 text-white px-4 py-2 hover:bg-amber-950 transition-colors"
                        >
                          開始使用
                        </button>
                      )}
                      {item.status === "in-use" && (
                        <button
                          onClick={() => changeStatus(item, "evaluated")}
                          className="text-[10px] tracking-wider uppercase border border-amber-900 text-amber-900 px-4 py-2 hover:bg-amber-50 transition-colors"
                        >
                          寫評價
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* 新增/編輯 Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="p-6 border-b border-stone-100 flex justify-between items-center sticky top-0 bg-white/95 backdrop-blur z-10">
              <h2 className="text-lg font-serif tracking-widest text-amber-900 uppercase">
                {formData.id ? "Edit" : "New"}
              </h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-stone-400 hover:text-stone-800 transition-colors"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="flex flex-col items-center gap-3">
                <div className="w-24 h-32 border border-stone-200 flex items-center justify-center bg-stone-50 overflow-hidden relative group hover:border-amber-900 transition-colors cursor-pointer">
                  {formData.image ? (
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="text-center text-stone-300 group-hover:text-amber-900 transition-colors">
                      <Camera
                        size={24}
                        className="mx-auto mb-1"
                        strokeWidth={1.5}
                      />
                      <span className="text-[10px] tracking-wider uppercase">
                        Photo
                      </span>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={handleImageUpload}
                  />
                </div>
                {formData.image && (
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, image: null })}
                    className="text-[10px] tracking-wider uppercase text-stone-400 hover:text-red-800"
                  >
                    移除相片
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 gap-5">
                <div className="col-span-2">
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    產品名稱 *
                  </label>
                  <input
                    required
                    type="text"
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    品牌
                  </label>
                  <input
                    type="text"
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent"
                    value={formData.brand}
                    onChange={(e) =>
                      setFormData({ ...formData, brand: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    詳細分類
                  </label>
                  <select
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent"
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    價錢 ($)
                  </label>
                  <input
                    type="number"
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    色號 / 香調
                  </label>
                  <input
                    type="text"
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent"
                    value={formData.shadeScent}
                    onChange={(e) =>
                      setFormData({ ...formData, shadeScent: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    適合季節
                  </label>
                  <select
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent"
                    value={formData.season}
                    onChange={(e) =>
                      setFormData({ ...formData, season: e.target.value })
                    }
                  >
                    {seasons.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    當前狀態
                  </label>
                  <select
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent"
                    value={formData.status}
                    onChange={(e) =>
                      setFormData({ ...formData, status: e.target.value })
                    }
                  >
                    <option value="wishlist">Wishlist</option>
                    <option value="in-use">Collection (用緊)</option>
                    <option value="evaluated">Blacklist (評價)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    開箱日期
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent text-stone-600"
                    value={formData.openDate}
                    onChange={(e) =>
                      setFormData({ ...formData, openDate: e.target.value })
                    }
                  />
                </div>
                <div>
                  <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                    到期日
                  </label>
                  <input
                    type="date"
                    className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent text-stone-600"
                    value={formData.expiryDate}
                    onChange={(e) =>
                      setFormData({ ...formData, expiryDate: e.target.value })
                    }
                  />
                </div>
              </div>

              {formData.status === "evaluated" && (
                <div className="bg-stone-50 p-5 border border-stone-100 space-y-5 mt-4">
                  <div>
                    <label className="text-[10px] tracking-widest uppercase text-stone-500 mb-3 block">
                      產品評分
                    </label>
                    <div className="flex gap-2 text-amber-900">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, rating: star })
                          }
                          className="transition-colors"
                        >
                          <Star
                            size={24}
                            fill={
                              formData.rating >= star ? "currentColor" : "none"
                            }
                            strokeWidth={1}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] tracking-widest uppercase text-stone-500 mb-3 block">
                      回購意向
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, repurchase: "yes" })
                        }
                        className={`flex-1 py-2 border text-xs tracking-wider transition-all ${
                          formData.repurchase === "yes"
                            ? "bg-amber-900 border-amber-900 text-white"
                            : "bg-transparent border-stone-300 text-stone-500 hover:border-amber-900"
                        }`}
                      >
                        會回購
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, repurchase: "no" })
                        }
                        className={`flex-1 py-2 border text-xs tracking-wider transition-all ${
                          formData.repurchase === "no"
                            ? "bg-stone-200 border-stone-300 text-stone-600"
                            : "bg-transparent border-stone-300 text-stone-500 hover:border-stone-400"
                        }`}
                      >
                        不再買
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <div>
                <label className="text-[10px] tracking-widest uppercase text-stone-400 mb-2 block">
                  備註
                </label>
                <textarea
                  className="w-full p-2 border-b border-stone-300 focus:border-amber-900 outline-none transition-all text-sm bg-transparent h-20 resize-none"
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                ></textarea>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-3 border border-stone-300 text-stone-500 text-xs tracking-widest uppercase hover:bg-stone-50 transition-colors"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-amber-900 text-white text-xs tracking-widest uppercase hover:bg-amber-950 transition-colors"
                >
                  儲存
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
