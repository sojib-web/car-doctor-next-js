import dbConnect, { collectionNames } from "@/lib/dbConnect";
import Image from "next/image";
import Link from "next/link";

const Services = async () => {
  const servicesData = dbConnect(collectionNames.servicesCollection);
  const data = await servicesData.find({}).toArray();

  return (
    <section className="px-4 py-16 bg-gradient-to-br from-white via-blue-50 to-white min-h-screen">
      {/* Header */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800 mb-3">
          Our Services
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto text-base">
          Discover premium quality services designed to meet your goals with
          efficiency and care.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {data.map((service) => (
          <div
            key={service._id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border"
          >
            {/* Image with fixed ratio */}
            <div className="relative w-full aspect-[16/9]">
              <Image
                src={service.img}
                alt={service.title}
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col justify-between h-[160px]">
              <div>
                <h3 className="text-lg font-bold text-gray-800 truncate">
                  {service.title}
                </h3>
                <p className="text-sm font-semibold text-blue-600 mt-1">
                  Price: ${service.price}
                </p>
              </div>

              <Link href={`/services/${service._id}`}>
                <button className="mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-2 px-4 rounded-lg text-sm font-semibold transition">
                  View Details
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
