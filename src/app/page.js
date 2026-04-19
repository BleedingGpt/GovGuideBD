import Hero from '@/components/Hero';
import CategoryBento from '@/components/CategoryBento';

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryBento />
      
      {/* How It Works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">
              How It Works
            </h2>
            <p className="text-slate-600">
              Get the information you need in 3 simple steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">🔍</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">1. Search</h3>
              <p className="text-slate-600">
                Search for the service you need or browse by category
              </p>
            </div>

            {/* Step 2 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">📋</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">2. View Details</h3>
              <p className="text-slate-600">
                Get all the required documents, fees, and processing time
              </p>
            </div>

            {/* Step 3 */}
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✅</span>
              </div>
              <h3 className="font-semibold text-slate-800 mb-2">3. Visit Office</h3>
              <p className="text-slate-600">
                Visit the nearest office with your documents and apply
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 px-4 bg-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Need Help Finding a Service?
          </h2>
          <p className="text-blue-100 mb-8">
            Can't find what you're looking for? We're here to help you.
          </p>
          <a 
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-700 font-semibold rounded-xl hover:bg-blue-50 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>
    </>
  );
}