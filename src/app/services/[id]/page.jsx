import dbConnect, { collectionNames } from "@/lib/dbConnect";
import { ObjectId } from "mongodb";
import Image from "next/image";
import Link from "next/link";
import { FaCheckCircle, FaMoneyBillWave } from "react-icons/fa";

const ServiceDetailsPage = async ({ params }) => {
  const p = await params;
  const ServicesCollection = dbConnect(collectionNames.servicesCollection);
  const service = await ServicesCollection.findOne({ _id: new ObjectId(p.id) });

  return (
    <div>
      {/* Top Banner */}
      <section className="flex justify-center items-center mt-4">
        <figure className="relative w-full max-w-6xl">
          <Image
            src="/assets/images/checkout/checkout.png"
            height={300}
            width={1140}
            alt="banner"
            className="w-full h-auto rounded-md"
          />
          <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 flex items-center px-8">
            <h1 className="text-white font-bold text-4xl">Service Details</h1>
          </div>
        </figure>
      </section>

      {/* Service Details */}
      <section className="px-4 py-12 max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
        {/* Image */}
        <div className="w-full">
          <Image
            src={service.img}
            width={600}
            height={400}
            alt={service.title}
            className="rounded-lg shadow-md w-full h-auto object-cover"
          />
        </div>

        {/* Info */}
        <div className="space-y-4">
          <h2 className="text-3xl font-semibold text-gray-800">
            {service.title}
          </h2>
          <p className="text-gray-600">{service.description}</p>

          <div className="flex items-center gap-2 text-green-600 text-lg">
            <FaCheckCircle />
            <span>Trusted & Verified</span>
          </div>

          <div className="flex items-center gap-2 text-blue-600 text-lg">
            <FaMoneyBillWave />
            <span className="font-semibold">Price: ${service.price}</span>
          </div>

          <Link href={`/checkout/${service._id}`}>
            <button className="mt-6 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
              Proceed to Checkout
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailsPage;
