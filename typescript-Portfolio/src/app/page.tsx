import Image from "next/image";
import Link from "next/link";
import Navbar from "./components/Navbar";
import Carousel from "./components/Carousel";
import ContactForm from "./components/ContactForm";
import Card from "./components/Card";

export default function Home() {
  return (
    <>
    
    <Navbar/>
    {/* Header */}
    <div>
    <section className="text-center p-6">
      <h1 className="mb-4 text-3xl font-extrabold text-gray-900 dark:text-white md:text-5xl lg:text-6xl">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-600">
          CREATIVITY
        </span>{" "}
        meets CODE.
      </h1>

      <p className="text-lg font-normal text-gray-500 lg:text-xl dark:text-gray-400 text-center mx-auto max-w-3xl">
  Turn your ideas into high-performance solutions. I combine design
  and coding to craft sleek apps, powerful websites, and custom
  software. From concept to launch, every detail is crafted to make
  your vision shine.
</p>

    </section>
    </div>

    {/* Hero & Carousel Side by Side */}
    <section id="about" className="scroll-mt-20">
    <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12 max-w-6xl mx-auto py-8">
      {/* Hero Section */}
      <div className="flex flex-col items-center w-full md:w-1/2">
        <Image
          src="https://img6.arthub.ai/649c472a-8058.webp"
          alt="Profile image"
          width={300}
          height={300}
          className="rounded-full object-cover mb-4"
        />
        <div className="text-center space-y-3">
          <div className="mb-3 text-2xl md:text-3xl text-gray-700 dark:text-gray-400">
            <p className="font-bold text-gray-900 dark:text-white">Kurt Teves</p>
            <p className="font-semibold text-gray-800 dark:text-gray-200">
              Full-Stack Web Developer
            </p>
          </div>
          <p className="text-gray-500 text-xl dark:text-gray-00 max-w-md mx-auto mb-4">
            Hi, I&apos;m Jonh Kurt Teves, a career shifter with a passion for technology. My focus is on creating visually appealing and highly functional digital experiences. I blend design and coding to bring innovative ideas to life, ensuring seamless and engaging user interactions across various platforms.
          </p>
        </div>
      </div>
      {/* Carousel Section */}
      <div className="w-full md:w-1/2 flex justify-center">
      {/* <h2 className="text-4xl font-bold dark:text-whote text-center mb-4"> CRAFTS </h2> */}
    <div className="w-full max-w-lg mt-28">
            <Carousel />
          </div>
      </div>
    </div>
    </section>


      {/* Projects Section */}
      <section id="projects" className="scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
  <h2 className="text-4xl font-bold text-center mb-8 dark:text-white text-gray-900">
    PROJECTS
  </h2>
        <Card  title="Asetrak" description="Track, manage, and monitor your assets in real time. Our asset tracking website helps you locate equipment, reduce losses, and streamline operations with live data and smart reporting." imageUrl="/images/project-asetrak.webp" link="https://asetrakv2-ui-weznbalgna-uw.a.run.app/"/>
        {/* <Card  title="E-Commerce" description="N/a" imageUrl="/images/placeholder2.webp" link="https://e-commerce-phi-lake.vercel.app/"/> */}
      </div>
      </section>
      
    <section id="contact">
     <div className="min-h-screen flex flex-col items-center justify-center bg-white">
  <ContactForm />
</div>
</section>
    </>
  );

}
