"use client";
import { useEffect, useState } from "react";

export default function RealEstateListings() {
  const [data, setData] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const fetchListings = async () => {
      const response = await fetch(
        "https://ynov-escape.vercel.app/api/v2/listings",
      );
      const result = await response.json();
      setData(result);
    };

    fetchListings();
  }, []);

  if (!data) return <div>Chargement...</div>;

  const { title, description, data: offers } = data;

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % offers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + offers.length) % offers.length);
  };

  return (
    <section className="max-w-[700px] mx-auto my-[100px]">
      <div className="flex flex-col gap-[40px]">
        <div className="flex flex-col gap-[20px]">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="text-lg">{description}</p>
        </div>
        <div className="grid grid-cols-2 gap-[10px]">
          <div className="h-[200px] bg-red-500"></div>
          <div className="h-[200px] bg-red-500"></div>
          <div className="h-[200px] bg-red-500"></div>
          <div className="h-[200px] bg-red-500"></div>
        </div>

        {/* Carrousel */}
        <div className="relative w-full h-[400px] bg-gray-100 rounded-xl overflow-hidden shadow-lg">
          {offers && offers.length > 0 && (
            <>
              <div className="w-full h-full flex">
                {[0, 1, 2].map((offset) => {
                  const index = (currentSlide + offset) % offers.length;
                  const offer = offers[index];
                  return (
                    <div key={offset} className="w-1/3 h-full p-2">
                      <div className="w-full h-full bg-white rounded-lg overflow-hidden shadow-sm flex flex-col">
                        <img
                          src={`https://placehold.co/400x300?text=${encodeURIComponent(offer.name)}`}
                          alt={offer.name}
                          className="w-full h-[200px] object-cover"
                        />
                        <div className="p-4 text-center flex-1">
                          <h3 className="font-bold truncate">{offer.name}</h3>
                          <p className="text-gray-600">{offer.price} €</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Boutons de navigation */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-sm transition"
              >
                ←
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-sm transition"
              >
                →
              </button>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
