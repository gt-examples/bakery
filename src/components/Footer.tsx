import { T } from "gt-next";

export default function Footer() {
  return (
    <footer className="bg-[#4A2C2A] text-[#FFF8F0] mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <T>
              <h3 className="font-serif text-lg font-bold mb-3">La Petite Boulangerie</h3>
              <p className="text-sm text-[#F2B5BC]/80">
                Handcrafted artisan breads, pastries, and cakes made with love since 2018.
              </p>
            </T>
          </div>
          <div>
            <T>
              <h3 className="font-serif text-lg font-bold mb-3">Resources</h3>
              <ul className="text-sm space-y-2 text-[#F2B5BC]/80">
                <li><a href="https://www.kingarthurbaking.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">King Arthur Baking</a></li>
                <li><a href="https://www.bbga.org" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">Bread Bakers Guild of America</a></li>
                <li><a href="https://www.fda.gov/food/food-labeling-nutrition" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">FDA Food Allergen Labeling</a></li>
              </ul>
            </T>
          </div>
          <div>
            <T>
              <h3 className="font-serif text-lg font-bold mb-3">Built With</h3>
              <p className="text-sm text-[#F2B5BC]/80">
                Internationalized with <a href="https://generaltranslation.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-white transition-colors">General Translation</a> and Next.js.
              </p>
            </T>
          </div>
        </div>
        <div className="border-t border-[#F2B5BC]/20 pt-6">
          <T>
            <p className="text-sm text-center text-[#F2B5BC]/60">
              This is an example application built with General Translation to demonstrate internationalization. It is not a real bakery or service.
            </p>
          </T>
        </div>
      </div>
    </footer>
  );
}
