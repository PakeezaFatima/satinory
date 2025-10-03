import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-yellow-50 to-white flex flex-col items-center text-center px-6">
      
      {/* Banner */}
      <div className="relative w-full max-w-4xl h-72 mt-10 mb-8">
        <Image
          src="/stationery-banner.jpg" // 👉 apni image public/stationery-banner.jpg me daalna
          alt="Stationery Shop"
          fill
          className="object-cover rounded-2xl shadow-lg"
        />
      </div>

      {/* Title */}
      <h1 className="text-4xl font-extrabold text-yellow-700 mb-4">
        Welcome to Smart Stationery
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-gray-700 max-w-2xl mb-8">
        Your one-stop shop for all stationery items — from notebooks and pens 
        to art supplies and office essentials. Quality products at affordable prices.
      </p>

      {/* Products Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mb-12">
        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
          <Image
            src="/notebooks.jpg"
            alt="Notebooks"
            width={200}
            height={150}
            className="mx-auto mb-4 rounded-lg"
          />
          <h3 className="font-semibold text-lg text-gray-800">Notebooks</h3>
          <p className="text-sm text-gray-600">High-quality paper notebooks.</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
          <Image
            src="/pen.jpg"
            alt="Pens"
            width={200}
            height={150}
            className="mx-auto mb-4 rounded-lg"
          />
          <h3 className="font-semibold text-lg text-gray-800">Pens</h3>
          <p className="text-sm text-gray-600">Smooth writing ball pens & gel pens.</p>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
          <Image
            src="/colors.webp"
            alt="Colors"
            width={200}
            height={150}
            className="mx-auto mb-4 rounded-lg"
          />
          <h3 className="font-semibold text-lg text-gray-800">Colors</h3>
          <p className="text-sm text-gray-600">Best paints and crayons for art lovers.</p>
        </div>
      </section>

      {/* CTA Button */}
      <a
        href="#contact"
        className="px-6 py-3 bg-yellow-600 text-white rounded-full shadow-md hover:bg-yellow-700 transition"
      >
        Contact Us
      </a>
    </main>
  );
}
