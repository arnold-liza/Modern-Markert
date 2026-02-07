export default function About() {
  return (
    <section className="px-6 py-16 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <div className="order-2 md:order-1">
          <h2 className="text-brand font-bold text-sm uppercase">Our Story</h2>
          <h1 className="text-4xl font-black text-gray-900 mt-2 mb-6">
            Driving Innovation from Nyanza to the World.
          </h1>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Based in the Southern Province of Rwanda, ABC Company started with a simple mission: 
         Is to distribute our products for all rwandans based on they category
          </p>
          <p className="text-gray-600 text-lg mb-8 leading-relaxed">
         Our makert is local but our vision is global. We have successfully delivered over 50 projects,
          ranging from sleek websites to robust mobile applications, all while maintaining a 100% client satisfaction rate.
          </p>
          
          {/* Stats */}
          <div className="grid grid-cols-2 gap-6 border-t pt-8 border-gray-100">
            <div>
              <p className="text-3xl font-black text-brand">50+</p>
              <p className="text-gray-500 font-medium">Projects Delivered</p>
            </div>
            <div>
              <p className="text-3xl font-black text-brand">100%</p>
              <p className="text-gray-500 font-medium">Client Satisfaction</p>
            </div>
          </div>
        </div>

        {/* Visual Element (A Placeholder for an Image) */}
        <div className="order-1 md:order-2 bg-gray-100 rounded-4xl aspect-square flex items-center justify-center relative overflow-hidden">
           <div className="absolute inset-0 bg-brand opacity-10"></div>
        </div>

      </div>
    </section>
  );
}