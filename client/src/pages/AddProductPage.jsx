// import { useState, useEffect } from "react";
// import { useAuth } from "../context/AuthContext";
// import "./AddProductPage.css";

// export default function AddProductPage() {
//   const { user } = useAuth();
//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//     type: "",
//     subcategory: "",
//     images: [""],
//     variants: [{ color: "", size: "", price: "", quantity: "" }],
//   });

//   const [meta, setMeta] = useState({ types: [], subcategories: [] });
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     fetch("/api/carpet-meta")
//       .then((res) => res.json())
//       .then((data) => setMeta(data))
//       .catch((err) => console.error("Failed to load meta:", err));
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleVariantChange = (index, field, value) => {
//     const newVariants = [...formData.variants];
//     newVariants[index][field] = value;
//     setFormData({ ...formData, variants: newVariants });
//   };

//   const handleImageChange = (index, value) => {
//     const newImages = [...formData.images];
//     newImages[index] = value;
//     setFormData({ ...formData, images: newImages });
//   };

//   const addVariant = () => {
//     setFormData({
//       ...formData,
//       variants: [...formData.variants, { color: "", size: "", price: "", quantity: "" }],
//     });
//   };

//   const removeVariant = (index) => {
//     const updated = [...formData.variants];
//     updated.splice(index, 1);
//     setFormData({ ...formData, variants: updated });
//   };

//   const addImage = () => {
//     setFormData({ ...formData, images: [...formData.images, ""] });
//   };

//   const validateForm = () => {
//     if (!formData.name.trim()) return "Name is required";
//     if (!formData.description.trim()) return "Description is required";
//     if (!formData.type) return "Type is required";
//     if (!formData.subcategory) return "Subcategory is required";
//     if (!formData.images.length || formData.images.some((img) => !img.trim()))
//       return "At least one image URL is required";
//     if (!formData.variants.length) return "At least one variant is required";

//     for (const v of formData.variants) {
//       if (!v.color || !v.size) return "Color and Size are required for each variant";
//       if (!v.price || v.price <= 0) return "Each variant must have a valid price";
//       if (!v.quantity || v.quantity <= 0) return "Each variant must have a valid quantity";
//     }
//     return null;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const error = validateForm();
//     if (error) {
//       alert(error);
//       return;
//     }

//     const productData = { ...formData, sellerId: user._id };
//     setLoading(true);

//     try {
//       const res = await fetch("/api/products", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(productData),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Failed to add product");

//       alert("✅ Product added successfully!");
//       setFormData({
//         name: "",
//         description: "",
//         type: "",
//         subcategory: "",
//         images: [""],
//         variants: [{ color: "", size: "", price: "", quantity: "" }],
//       });
//     } catch (err) {
//       console.error(err);
//       alert("❌ Error adding product: " + err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="add-product-container">
//       <h2 className="page-title">➕ Add New Product</h2>
//       <form onSubmit={handleSubmit} className="add-product-form">
//         {/* Name */}
//         <label>Name:</label>
//         <input
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           placeholder="Enter product name"
//           required
//         />

//         {/* Description */}
//         <label>Description:</label>
//         <textarea
//           name="description"
//           value={formData.description}
//           onChange={handleChange}
//           placeholder="Enter product description"
//           required
//         />

//         {/* Type */}
//         <label>Type:</label>
//         <select name="type" value={formData.type} onChange={handleChange} required>
//           <option value="">Select Type</option>
//           {meta.types.map((t, i) => (
//             <option key={i} value={t}>
//               {t}
//             </option>
//           ))}
//         </select>

//         {/* Subcategory */}
//         <label>Subcategory:</label>
//         <select
//           name="subcategory"
//           value={formData.subcategory}
//           onChange={handleChange}
//           required
//         >
//           <option value="">Select Subcategory</option>
//           {meta.subcategories.map((s, i) => (
//             <option key={i} value={s}>
//               {s}
//             </option>
//           ))}
//         </select>

//         {/* Images */}
//         <label>Images:</label>
//         {formData.images.map((img, i) => (
//           <input
//             key={i}
//             value={img}
//             placeholder="Enter image URL"
//             onChange={(e) => handleImageChange(i, e.target.value)}
//             required
//           />
//         ))}
//         <button type="button" onClick={addImage} className="secondary-btn">
//           ➕ Add Image URL
//         </button>

//         {/* Variants */}
//         <label>Variants:</label>
//         {formData.variants.map((v, i) => (
//           <div key={i} className="variant-block">
//             <input
//               placeholder="Color"
//               value={v.color}
//               onChange={(e) => handleVariantChange(i, "color", e.target.value)}
//               required
//             />
//             <input
//               placeholder="Size"
//               value={v.size}
//               onChange={(e) => handleVariantChange(i, "size", e.target.value)}
//               required
//             />
//             <input
//               placeholder="Price"
//               type="number"
//               value={v.price}
//               onChange={(e) => handleVariantChange(i, "price", e.target.value)}
//               required
//             />
//             <input
//               placeholder="Quantity"
//               type="number"
//               value={v.quantity}
//               onChange={(e) => handleVariantChange(i, "quantity", e.target.value)}
//               required
//             />
//             {formData.variants.length > 1 && (
//               <button
//                 type="button"
//                 onClick={() => removeVariant(i)}
//                 className="remove-variant-btn"
//               >
//                 ❌
//               </button>
//             )}
//           </div>
//         ))}
//         <button type="button" onClick={addVariant} className="secondary-btn">
//           ➕ Add Another Variant
//         </button>

//         {/* Submit */}
//         <button type="submit" className="primary-btn" disabled={loading}>
//           {loading ? "⏳ Adding..." : "✅ Add Product"}
//         </button>
//       </form>
//     </div>
//   );
// }
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import "./AddProductPage.css";

export default function AddProductPage() {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "",
    subcategory: "",
    images: [""],
    variants: [{ color: "", size: "", price: "", quantity: "" }],
  });

  const [meta, setMeta] = useState({ types: [], subcategories: [] });
  const [loading, setLoading] = useState(false);
  const [uploadingImages, setUploadingImages] = useState([]);

  useEffect(() => {
    fetch("/api/carpet-meta")
      .then((res) => res.json())
      .then((data) => setMeta(data))
      .catch((err) => console.error("Failed to load meta:", err));
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleVariantChange = (index, field, value) => {
    const newVariants = [...formData.variants];
    newVariants[index][field] = value;
    setFormData({ ...formData, variants: newVariants });
  };

  const handleImageChange = (index, value) => {
    const newImages = [...formData.images];
    newImages[index] = value;
    setFormData({ ...formData, images: newImages });
  };

  // Handle file upload
  // const handleFileUpload = async (index, file) => {
  //   if (!file) return;

  //   const formData = new FormData();
  //   formData.append("image", file);

  //   setUploadingImages(prev => [...prev, index]);

  //   try {
  //     const response = await fetch("http://localhost:5000/api/upload/product-image", {
  //       method: "POST",
  //       body: formData,
  //     });

  //     if (!response.ok) {
  //       throw new Error("Upload failed");
  //     }

  //     const data = await response.json();
      
  //     // Update the image URL in form data
  //     const newImages = [...formData.images];
  //     newImages[index] = data.imageUrl;
  //     setFormData(prev => ({ ...prev, images: newImages }));
      
  //     alert("✅ Image uploaded successfully!");
  //   } catch (error) {
  //     console.error("Upload error:", error);
  //     alert("❌ Failed to upload image");
  //   } finally {
  //     setUploadingImages(prev => prev.filter(i => i !== index));
  //   }
  // };
  const handleFileUpload = async (index, file) => {
    if (!file) {
      console.log('❌ No file selected');
      return;
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('❌ Please select an image file');
      return;
    }

    console.log('📁 File selected:', file.name, file.size, file.type);

    // Use a different variable name for FormData to avoid conflict
    const uploadFormData = new FormData();
    uploadFormData.append("image", file);

    setUploadingImages(prev => [...prev, index]);

    try {
      const API_BASE_URL = 'http://localhost:5000';
      const uploadUrl = `${API_BASE_URL}/api/upload/product-image`;
      
      console.log('🚀 Making upload request to:', uploadUrl);

      const response = await fetch(uploadUrl, {
        method: "POST",
        body: uploadFormData,
        // Don't set Content-Type header - let browser set it with boundary
      });

      console.log('📨 Response status:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Upload failed:', errorText);
        throw new Error(`Upload failed: ${response.status} ${errorText}`);
      }

      const data = await response.json();
      console.log('✅ Upload successful:', data);
      
      // Update the image URL in form data - use the component state formData
      const newImages = [...formData.images]; // This is the component state
      newImages[index] = data.imageUrl;
      setFormData(prev => ({ ...prev, images: newImages }));
      
      alert("✅ Image uploaded successfully!");
    } catch (error) {
      console.error("❌ Upload error:", error);
      alert("❌ Failed to upload image: " + error.message);
    } finally {
      setUploadingImages(prev => prev.filter(i => i !== index));
    }
  };
  const addVariant = () => {
    setFormData({
      ...formData,
      variants: [...formData.variants, { color: "", size: "", price: "", quantity: "" }],
    });
  };

  const removeVariant = (index) => {
    const updated = [...formData.variants];
    updated.splice(index, 1);
    setFormData({ ...formData, variants: updated });
  };

  const addImage = () => {
    setFormData({ ...formData, images: [...formData.images, ""] });
  };

  const removeImage = (index) => {
    const updated = [...formData.images];
    updated.splice(index, 1);
    setFormData({ ...formData, images: updated });
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.description.trim()) return "Description is required";
    if (!formData.type) return "Type is required";
    if (!formData.subcategory) return "Subcategory is required";
    if (!formData.images.length || formData.images.some((img) => !img.trim()))
      return "At least one image URL is required";
    if (!formData.variants.length) return "At least one variant is required";

    for (const v of formData.variants) {
      if (!v.color || !v.size) return "Color and Size are required for each variant";
      if (!v.price || v.price <= 0) return "Each variant must have a valid price";
      if (!v.quantity || v.quantity <= 0) return "Each variant must have a valid quantity";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      alert(error);
      return;
    }

    // Filter out empty image entries
    const filteredImages = formData.images.filter(img => img.trim() !== "");
    
    const productData = { 
      ...formData, 
      images: filteredImages,
      sellerId: user._id 
    };
    
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add product");

      alert("✅ Product added successfully!");
      setFormData({
        name: "",
        description: "",
        type: "",
        subcategory: "",
        images: [""],
        variants: [{ color: "", size: "", price: "", quantity: "" }],
      });
    } catch (err) {
      console.error(err);
      alert("❌ Error adding product: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      {/* Go Back Button - Added here */}
      <button 
        type="button" 
        onClick={() => window.history.back()} 
        className="go-back-btn"
        style={{
          marginBottom: '20px',
          padding: '8px 16px',
          backgroundColor: '#6c757d',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        ← Go Back
      </button>
      <h2 className="page-title">➕ Add New Product</h2>
      <form onSubmit={handleSubmit} className="add-product-form">
        {/* Name */}
        <label>Name:</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter product name"
          required
        />

        {/* Description */}
        <label>Description:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter product description"
          required
        />

        {/* Type */}
        <label>Type:</label>
        <select name="type" value={formData.type} onChange={handleChange} required>
          <option value="">Select Type</option>
          {meta.types.map((t, i) => (
            <option key={i} value={t}>
              {t}
            </option>
          ))}
        </select>

        {/* Subcategory */}
        <label>Subcategory:</label>
        <select
          name="subcategory"
          value={formData.subcategory}
          onChange={handleChange}
          required
        >
          <option value="">Select Subcategory</option>
          {meta.subcategories.map((s, i) => (
            <option key={i} value={s}>
              {s}
            </option>
          ))}
        </select>

        {/* Images - Updated Section */}
        <label>Images:</label>
        {formData.images.map((img, i) => (
          <div key={i} className="image-input-group">
            <input
              value={img}
              placeholder="Enter image URL or upload file"
              onChange={(e) => handleImageChange(i, e.target.value)}
              required
            />
            <div className="image-upload-options">
              <span className="or-text">OR</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  console.log('🖱️ File input changed:', e.target.files[0]);
                  handleFileUpload(i, e.target.files[0]);
                }}
                className="file-input"
                id={`file-upload-${i}`}
              />
              <label 
                htmlFor={`file-upload-${i}`} 
                className={`upload-btn ${uploadingImages.includes(i) ? 'uploading' : ''}`}
              >
                {uploadingImages.includes(i) ? '📤 Uploading...' : '📁 Upload Image'}
              </label>
              {formData.images.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeImage(i)}
                  className="remove-image-btn"
                >
                  ❌
                </button>
              )}
            </div>
            {img && (
              <div className="image-preview">
                <img src={img} alt="Preview" onError={(e) => {
                  e.target.style.display = 'none';
                }} />
              </div>
            )}
          </div>
        ))}
        <button type="button" onClick={addImage} className="secondary-btn">
          ➕ Add Another Image
        </button>

        {/* Variants */}
        <label>Variants:</label>
        {formData.variants.map((v, i) => (
          <div key={i} className="variant-block">
            <input
              placeholder="Color"
              value={v.color}
              onChange={(e) => handleVariantChange(i, "color", e.target.value)}
              required
            />
            <input
              placeholder="Size"
              value={v.size}
              onChange={(e) => handleVariantChange(i, "size", e.target.value)}
              required
            />
            <input
              placeholder="Price"
              type="number"
              value={v.price}
              onChange={(e) => handleVariantChange(i, "price", e.target.value)}
              required
            />
            <input
              placeholder="Quantity"
              type="number"
              value={v.quantity}
              onChange={(e) => handleVariantChange(i, "quantity", e.target.value)}
              required
            />
            {formData.variants.length > 1 && (
              <button
                type="button"
                onClick={() => removeVariant(i)}
                className="remove-variant-btn"
              >
                ❌
              </button>
            )}
          </div>
        ))}
        <button type="button" onClick={addVariant} className="secondary-btn">
          ➕ Add Another Variant
        </button>

        {/* Submit */}
        <button type="submit" className="primary-btn" disabled={loading}>
          {loading ? "⏳ Adding..." : "✅ Add Product"}
        </button>
      </form>
    </div>
  );
}