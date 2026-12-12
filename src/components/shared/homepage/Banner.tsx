import Image from "next/image";
import bannerImg from "@/assets/hero_img.jpg";

const Banner = () => {
  return (
    <section className="py-20">
        <div className="container mx-auto grid grid-cols-2 gap-4 items-center rounded-3xl p-15 bg-slate-200">
      {/* Left Content */}
      <div className="space-y-4">
        <h2 className="font-bold text-5xl">
          Books to freshen up
          <br />
           your bookshelf
        </h2>

        <button className="btn btn-success mt-4">
          View the task
        </button>
      </div>

      {/* Right Image */}
      <div>
        <Image
          src={bannerImg}
          alt="Hero Banner"
          width={500}
          height={400}
          priority
          className="w-full h-auto"
        />
      </div>
    </div>
    </section>
  );
};

export default Banner;
