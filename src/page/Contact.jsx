import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you!MODERN MAKERT will get back to you soon.");
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section className="px-6 py-16 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        
        {/* Left: Contact Information */}
        <div className="space-y-8">
          <div>
            <h2 className="text-brand font-bold uppercase tracking-widest text-sm">Contact Us</h2>
            <h1 className="text-4xl font-black text-gray-900 mt-2">Let’s Start a Project</h1>
            <p className="text-gray-600 mt-4 text-lg">
              Visit our office in Nyanza or send us a message online. We are ready to modernize your business.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-full text-brand">📍</div>
              <div>
                <p className="font-bold text-gray-900">Our Location</p>
                <p className="text-gray-600">Nyanza District, Southern Province, Rwanda</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-blue-50 p-3 rounded-full text-brand">📧</div>
              <div>
                <p className="font-bold text-gray-900">Email Us</p>
                <p className="text-gray-600">modernmakert@gmail.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Modern Form */}
        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl shadow-blue-50">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
              <input 
                type="text" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand/50 transition"
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
              <input 
                type="email" 
                required
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand/50 transition"
                placeholder="modermakert@gmail.com"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
              <textarea 
                rows="4" 
                required
                /* FIXED THE TYPO HERE: focusyhis -> focus:ring-2 */
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand/50 transition"
                placeholder="How can we help you?"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              className="w-full bg-brand text-white py-4 rounded-xl font-bold hover:bg-blue-700 hover:shadow-lg transition-all cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}