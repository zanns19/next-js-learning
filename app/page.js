"use client"
import { submitHandle } from "@/actions/form";
import { useRef } from "react";
export default function Home() {
  const ref = useRef()
  return (
    <div>
      <main>
        <form
        ref={ref}
          action={(e)=>{submitHandle(e);ref.current.reset()}}
          className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md space-y-5"
        >
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Name
            </label>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Enter your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label
              htmlFor="add"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Address
            </label>
            <input
              type="text"
              name="add"
              id="add"
              placeholder="Enter your address"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <button
        
            className="w-full bg-blue-600 text-white py-2.5 rounded-lg font-medium hover:bg-blue-700 transition duration-200"
          >
            Submit
          </button>
        </form>
        <div>
        </div>
      </main>
    </div>
  );
}
