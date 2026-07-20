import React from "react";
import {
  FaInstagram,
  FaTelegramPlane,
  FaPhone,
  FaEnvelope,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="
      min-h-screen
      bg-[#020617]
      text-white
      py-24
      px-6
      relative
      overflow-hidden
      "
    >

      {/* Background glow */}
      <div className="
      absolute
      w-96
      h-96
      bg-cyan-500/20
      blur-3xl
      rounded-full
      top-10
      left-10
      "></div>

      <div className="
      absolute
      w-96
      h-96
      bg-purple-500/20
      blur-3xl
      rounded-full
      bottom-10
      right-10
      "></div>


      <div className="
      max-w-5xl
      mx-auto
      relative
      z-10
      ">


        <div className="text-center">

          <h2 className="
          text-5xl
          md:text-6xl
          font-black
          ">
            Contact
            <span className="text-cyan-400"> Me</span>
          </h2>

          <p className="
          text-gray-400
          mt-5
          text-lg
          ">
            Let's build something amazing together 🚀
          </p>

        </div>



        <div className="
        grid
        md:grid-cols-2
        gap-8
        mt-14
        ">



          {/* Contact info */}

          <div className="
          bg-white/5
          backdrop-blur-xl
          border
          border-white/10
          rounded-3xl
          p-8
          ">


            <h3 className="
            text-3xl
            font-bold
            ">
              Get In Touch
            </h3>


            <p className="
            text-gray-400
            mt-4
            ">
              You can contact me through social networks or phone.
            </p>



            <div className="space-y-5 mt-8">


              <a
                href="https://www.instagram.com/"
                target="_blank"
                className="
                flex
                items-center
                gap-4
                bg-white/10
                p-4
                rounded-2xl
                hover:bg-pink-500/20
                transition
                "
              >

                <FaInstagram className="text-3xl text-pink-500"/>

                <div>
                  <h4 className="font-bold">
                    Instagram
                  </h4>

                  <p className="text-gray-400">
                    @instagram
                  </p>
                </div>

              </a>




              <a
                href="https://web.telegram.org/k/"
                target="_blank"
                className="
                flex
                items-center
                gap-4
                bg-white/10
                p-4
                rounded-2xl
                hover:bg-blue-500/20
                transition
                "
              >

                <FaTelegramPlane className="text-3xl text-blue-400"/>

                <div>
                  <h4 className="font-bold">
                    Telegram
                  </h4>

                  <p className="text-gray-400">
                    Message me
                  </p>
                </div>

              </a>




              <a
                href="tel:+998942181615"
                className="
                flex
                items-center
                gap-4
                bg-white/10
                p-4
                rounded-2xl
                hover:bg-green-500/20
                transition
                "
              >

                <FaPhone className="text-3xl text-green-400"/>

                <div>
                  <h4 className="font-bold">
                    Phone
                  </h4>

                  <p className="text-gray-400">
                    +998 94 218 16 15
                  </p>
                </div>

              </a>


            </div>


          </div>




          {/* Message box */}

          <div className="
          bg-white/5
          backdrop-blur-xl
          border
          border-white/10
          rounded-3xl
          p-8
          ">


            <h3 className="
            text-3xl
            font-bold
            ">
              Send Message
            </h3>


            <div className="space-y-5 mt-8">


              <input
                type="text"
                placeholder="Your Name"
                className="
                w-full
                bg-white/10
                border
                border-white/10
                rounded-xl
                px-5
                py-4
                outline-none
                focus:border-cyan-400
                "
              />


              <input
                type="email"
                placeholder="Your Email"
                className="
                w-full
                bg-white/10
                border
                border-white/10
                rounded-xl
                px-5
                py-4
                outline-none
                focus:border-cyan-400
                "
              />


              <textarea
                placeholder="Your Message"
                rows="5"
                className="
                w-full
                bg-white/10
                border
                border-white/10
                rounded-xl
                px-5
                py-4
                outline-none
                focus:border-cyan-400
                "
              ></textarea>



              <button
                className="
                w-full
                bg-cyan-400
                text-black
                py-4
                rounded-xl
                font-bold
                flex
                justify-center
                items-center
                gap-3
                hover:scale-105
                transition
                "
              >

                <FaPaperPlane/>
                Send Message

              </button>


            </div>


          </div>



        </div>


      </div>


    </section>
  );
}

export default Contact;