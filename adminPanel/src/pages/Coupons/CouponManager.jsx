// import React, { useState, useEffect } from 'react';
// import api from '../../services/api';

// const CouponManager = () => {
//   const [coupons, setCoupons] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [editingCoupon, setEditingCoupon] = useState(null);
//   const [formData, setFormData] = useState({
//     code: '',
//     discountPercentage: '',
//     expiryDate: '',
//     description: ''
//   });

//   useEffect(() => {
//     fetchCoupons();
//   }, []);

//   const fetchCoupons = async () => {
//     try {
//       const res = await api.get('/rewards/admin/coupons');
//       setCoupons(res.data);
//     } catch (error) {
//       console.error("Error fetching coupons:", error);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleOpenModal = (coupon = null) => {
//     if (coupon) {
//       setEditingCoupon(coupon);
//       setFormData({
//         code: coupon.code,
//         discountPercentage: coupon.discountPercentage,
//         expiryDate: new Date(coupon.expiryDate).toISOString().split('T')[0],
//         description: coupon.description || ''
//       });
//     } else {
//       setEditingCoupon(null);
//       setFormData({
//         code: '',
//         discountPercentage: '',
//         expiryDate: '',
//         description: ''
//       });
//     }
//     setIsModalOpen(true);
//   };

//   const handleCloseModal = () => {
//     setIsModalOpen(false);
//     setEditingCoupon(null);
//     setFormData({
//       code: '',
//       discountPercentage: '',
//       expiryDate: '',
//       description: ''
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       const payload = {
//         ...formData,
//         code: formData.code.toUpperCase(),
//         discountPercentage: parseInt(formData.discountPercentage)
//       };

//       if (editingCoupon) {
//         await api.put(`/rewards/admin/coupons/${editingCoupon._id}`, payload);
//       } else {
//         await api.post('/rewards/admin/coupons', payload);
//       }
      
//       fetchCoupons();
//       handleCloseModal();
//     } catch (error) {
//       console.error("Error saving coupon:", error);
//       alert("Failed to save coupon. See console.");
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this coupon?")) {
//       try {
//         await api.delete(`/rewards/admin/coupons/${id}`);
//         fetchCoupons();
//       } catch (error) {
//         console.error("Error deleting coupon:", error);
//         alert("Failed to delete coupon.");
//       }
//     }
//   };

//   const handleToggleStatus = async (id, currentStatus) => {
//     try {
//       await api.patch(`/rewards/admin/coupons/${id}/toggle`, { isActive: !currentStatus });
//       fetchCoupons();
//     } catch (error) {
//       console.error("Error toggling coupon status:", error);
//     }
//   };

//   if (isLoading) {
//     return (
//       <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
//         Loading coupons...
//       </div>
//     );
//   }

//   return (
//     <div style={{ height: 'calc(100vh - 140px)', overflowY: 'auto', paddingRight: '0.5rem' }}>
//       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
//         <div>
//           <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: '0.5rem' }}>Coupon Management</h1>
//           <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Create and manage discount coupons for users</p>
//         </div>
//         <button 
//           className="btn-primary"
//           onClick={() => handleOpenModal()}
//           style={{ padding: '0.75rem 1.5rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}
//         >
//           + Create Coupon
//         </button>
//       </div>

//       {/* Coupons Table */}
//       <div style={{ background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-color)', overflow: 'hidden' }}>
//         <div style={{ overflowX: 'auto', maxHeight: 'calc(100vh - 280px)', overflowY: 'auto' }}>
//           <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//             <thead>
//               <tr style={{ background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--border-color)' }}>
//                 <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.85rem' }}>Code</th>
//                 <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.85rem' }}>Discount</th>
//                 <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.85rem' }}>Expiry Date</th>
//                 <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.85rem' }}>Status</th>
//                 <th style={{ padding: '1rem', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.85rem' }}>Description</th>
//                 <th style={{ padding: '1rem', textAlign: 'right', color: 'var(--text-muted)', fontWeight: 600, fontSize: '0.85rem' }}>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {coupons.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
//                     No coupons found. Create your first coupon to get started.
//                   </td>
//                 </tr>
//               ) : (
//                 coupons.map((coupon) => (
//                   <tr key={coupon._id} style={{ borderBottom: '1px solid var(--border-color)' }}>
//                     <td style={{ padding: '1rem' }}>
//                       <div style={{ fontWeight: 600, fontFamily: 'monospace', fontSize: '0.95rem' }}>{coupon.code}</div>
//                     </td>
//                     <td style={{ padding: '1rem' }}>
//                       <span style={{ 
//                         padding: '0.25rem 0.75rem', 
//                         background: 'rgba(16, 185, 129, 0.1)', 
//                         color: '#10b981', 
//                         borderRadius: '6px', 
//                         fontWeight: 600,
//                         fontSize: '0.9rem'
//                       }}>
//                         {coupon.discountPercentage}% OFF
//                       </span>
//                     </td>
//                     <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
//                       {new Date(coupon.expiryDate).toLocaleDateString()}
//                     </td>
//                     <td style={{ padding: '1rem' }}>
//                       <button
//                         onClick={() => handleToggleStatus(coupon._id, coupon.isActive)}
//                         style={{
//                           padding: '0.25rem 0.75rem',
//                           background: coupon.isActive ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
//                           color: coupon.isActive ? '#10b981' : '#ef4444',
//                           border: `1px solid ${coupon.isActive ? '#10b981' : '#ef4444'}`,
//                           borderRadius: '6px',
//                           cursor: 'pointer',
//                           fontSize: '0.85rem',
//                           fontWeight: 600
//                         }}
//                       >
//                         {coupon.isActive ? 'Active' : 'Inactive'}
//                       </button>
//                     </td>
//                     <td style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '200px' }}>
//                       {coupon.description || '-'}
//                     </td>
//                     <td style={{ padding: '1rem', textAlign: 'right' }}>
//                       <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
//                         <button
//                           onClick={() => handleOpenModal(coupon)}
//                           className="btn-icon"
//                           style={{ color: 'var(--primary)', background: 'rgba(59, 130, 246, 0.1)', padding: '0.5rem', borderRadius: '6px', cursor: 'pointer', border: 'none' }}
//                           title="Edit"
//                         >
//                           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
//                         </button>
//                         <button
//                           onClick={() => handleDelete(coupon._id)}
//                           className="btn-icon"
//                           style={{ color: 'var(--danger)', background: 'rgba(239, 68, 68, 0.1)', padding: '0.5rem', borderRadius: '6px', cursor: 'pointer', border: 'none' }}
//                           title="Delete"
//                         >
//                           <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
//                         </button>
//                       </div>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       {/* Create/Edit Modal */}
//       {isModalOpen && (
//         <div className="modal-overlay" onClick={handleCloseModal}>
//           <div className="modal" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '500px' }}>
//             <div className="modal-header">
//               <h2>{editingCoupon ? 'Edit Coupon' : 'Create New Coupon'}</h2>
//               <button className="close-modal-btn" onClick={handleCloseModal}>&times;</button>
//             </div>

//             <form onSubmit={handleSubmit}>
//               <div style={{ marginBottom: '1.25rem' }}>
//                 <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Coupon Code *</label>
//                 <input
//                   type="text"
//                   name="code"
//                   value={formData.code}
//                   onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
//                   placeholder="e.g. RANKU1"
//                   required
//                   style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', fontFamily: 'monospace', fontSize: '1rem', textTransform: 'uppercase' }}
//                 />
//               </div>

//               <div style={{ marginBottom: '1.25rem' }}>
//                 <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Discount Percentage *</label>
//                 <input
//                   type="number"
//                   name="discountPercentage"
//                   value={formData.discountPercentage}
//                   onChange={(e) => setFormData({ ...formData, discountPercentage: e.target.value })}
//                   placeholder="e.g. 20"
//                   min="0"
//                   max="100"
//                   required
//                   style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }}
//                 />
//               </div>

//               <div style={{ marginBottom: '1.25rem' }}>
//                 <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Expiry Date *</label>
//                 <input
//                   type="date"
//                   name="expiryDate"
//                   value={formData.expiryDate}
//                   onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
//                   required
//                   style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)' }}
//                 />
//               </div>

//               <div style={{ marginBottom: '1.5rem' }}>
//                 <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 600 }}>Description (Optional)</label>
//                 <textarea
//                   name="description"
//                   value={formData.description}
//                   onChange={(e) => setFormData({ ...formData, description: e.target.value })}
//                   placeholder="e.g. Welcome discount for new users"
//                   rows="3"
//                   style={{ width: '100%', padding: '0.75rem', background: 'var(--bg-input)', border: '1px solid var(--border-color)', borderRadius: '8px', color: 'var(--text-main)', resize: 'vertical' }}
//                 />
//               </div>

//               <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
//                 <button
//                   type="button"
//                   onClick={handleCloseModal}
//                   style={{ padding: '0.75rem 1.5rem', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
//                 >
//                   Cancel
//                 </button>
//                 <button
//                   type="submit"
//                   className="btn-primary"
//                   style={{ padding: '0.75rem 1.5rem', background: 'var(--primary)', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 600 }}
//                 >
//                   {editingCoupon ? 'Update Coupon' : 'Create Coupon'}
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default CouponManager;