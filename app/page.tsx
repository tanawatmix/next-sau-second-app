import React from "react";
import { Itim } from "next/font/google";
import localfont2 from "next/font/local";
import le1 from "./images/le1.jpg";
import Image from "next/image";
import Link from "next/link";

const itim = Itim({
  subsets: ["latin"],
  weight: ["400"],
});

const ThaiSAU = localfont2({
  src: [
    {
      path: "./fonts/Milk.ttf",
      weight: "400",
      style: "normal",
    },
  ],
});

export default function HomePage() {
  return (
    <div className="p-10">
      <Link href="/about">
        <button className="cursor-pointer bg-gray-200 border-2 rounded-xl p-2 hover:scale-120 hover:bg-green-300 transition-transform">
          Click Me!
        </button>
      </Link>
      <h1 className="text-4xl font-bold text-green-600 text-center animate-bounce">
        DTI Coffee Cafe
      </h1>

      <h3 className="text-2xl font-semibold text-green-500 text-center">
        ร้านกาแฟ DTI WOW
      </h3>
      <hr className="my-4" />
      <p className="text-center text-2xl">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi
        quibusdam rem quis aut atque molestias laborum voluptas nam quia sed
        repudiandae inventore est neque, sunt esse ipsum, aperiam delectus error
        provident temporibus magni perspiciatis sequi? Eius, omnis. Voluptatibus
        excepturi tempora molestiae dolorum atque beatae sit. Itaque corporis
        provident dolore doloribus?
      </p>

      <hr className="my-4" />
      <p className={`${ThaiSAU.className} text-center`}>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi
        quibusdam rem quis aut atque molestias laborum voluptas nam quia sed
        repudiandae inventore est neque, sunt esse ipsum, aperiam delectus error
        provident temporibus magni perspiciatis sequi? Eius, omnis. Voluptatibus
        excepturi tempora molestiae dolorum atque beatae sit. Itaque corporis
        provident dolore doloribus?
      </p>
      <hr className="my-4" />

      <p className={`${itim.className} text-center`}>
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Animi
        quibusdam rem quis aut atque molestias laborum voluptas nam quia sed
        repudiandae inventore est neque, sunt esse ipsum, aperiam delectus error
        provident temporibus magni perspiciatis sequi? Eius, omnis. Voluptatibus
        excepturi tempora molestiae dolorum atque beatae sit. Itaque corporis
        provident dolore doloribus?
      </p>
      <hr className="my-4" />
      <div className="bg-pink-200 py-10">
        <Image
          src="/le2.jpg"
          alt=""
          width={400}
          height={400}
          className="justify-self-center rounded-3xl"
        />
      </div>
      <hr className="my-4" />
      <div className="bg-green-200 py-10">
        <Image
          src={le1}
          alt="le1"
          width={400}
          height={400}
          className="justify-self-center rounded-full"
        />
      </div>
      <hr className="my-4" />
      <div className="bg-amber-200 py-10">
        <Image
          src="https://cdn.pixabay.com/photo/2025/08/17/10/46/bird-9779577_1280.png"
          alt="bird"
          width={200}
          height={500}
          className="justify-self-center"
        />
      </div>
      <hr className="my-4" />
    </div>
  );
}
