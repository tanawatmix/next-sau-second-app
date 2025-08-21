import React from "react";
import MYB from "../components/MyB";

export default function Page() {
  console.log("About page loaded55555+");
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold text-green-600 text-center  animate-bounce">
        ABOUT Page
      </h1>
      <hr className="my-4" />
      <h1 className="text-2xl font-semibold text-center">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. At veniam vel
        accusantium error illo iure provident numquam modi eveniet aut possimus
        ipsam ullam quae omnis eaque qui reiciendis praesentium deleniti, rem
        architecto a consequatur impedit alias! Error quibusdam ab soluta
        asperiores modi obcaecati amet recusandae pariatur nulla delectus,
        exercitationem cupiditate?
      </h1>

      <hr className="my-4" />

      <MYB />
    </div>
  );
}
