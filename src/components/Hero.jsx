const Hero = ({ openModal }) => {
  return (
    <div className="text-center py-24 px-6">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">
        Welcome to Our Platform
      </h1>
      <p className="text-gray-600 text-lg mb-6">Build amazing things with us</p>

      <button
        onClick={openModal}
        className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition shadow-lg"
      >
        Get Started
      </button>
    </div>
  );
};

export default Hero;
