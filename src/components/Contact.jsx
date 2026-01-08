import React from 'react';

const Contact = () => {
  return (
    <div id='contact' className="flex overflow-hidden justify-between flex-col px-6 pt-8 pb-14 mx-auto h-full w-full text-black bg-green-300 rounded-3xl ">
      <div className="flex gap-10 justify-between md:text-lg lg:text-xl items-end text-base font-light">
        <p>
          Have some <br /> questions?
        </p>
        <img loading="lazy" src="https://cdn.builder.io/api/v1/image/assets/TEMP/6ec8263890bbbe4ce7fe0bd6a76f454cc9ba05266209e4c4dc8bb3c5c5f93a22?placeholderIfAbsent=true&apiKey=ea457efb1f9e459882415a0a064534ce" alt="" className="object-contain shrink-0 aspect-square w-[38px]" />
      </div>
      <h2 className="self-start mt-12 lg:mt-24 text-6xl font-medium ">
        Contact me
      </h2>
    </div>
  );
};

{/* <div
    className=" inset-0 h-full w-full backface-hidden transform rotate-y-180 flex flex-col items-center justify-center px-6 pt-8 pb-14 mx-auto bg-white rounded-3xl"
  >
    <h2 className="text-4xl font-bold mb-6">Contact Form</h2>
    <form className="flex flex-col gap-4 w-full max-w-md">
      <input
        type="text"
        placeholder="Your Name"
        className="p-2 border border-gray-300 rounded-lg"
      />
      <input
        type="email"
        placeholder="Your Email"
        className="p-2 border border-gray-300 rounded-lg"
      />
      <textarea
        placeholder="Your Message"
        className="p-2 border border-gray-300 rounded-lg"
        rows="5"
      />
      <button
        type="submit"
        className="mt-4 p-2 bg-green-500 text-white rounded-lg"
      >
        Submit
      </button>
    </form>
    <button
      onClick={handleClose}
      className="absolute top-4 right-4 p-2 bg-gray-600 text-white rounded-full"
    >
      X
    </button>
  </div> */}

export default Contact;