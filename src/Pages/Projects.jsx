import React, { useState } from "react";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaHeart,
  FaRegHeart,
  FaShoppingCart,
  FaFilm,
  FaBook,
  FaHamburger,
  FaLaptopCode,
  FaChartLine,
  FaCode,
} from "react-icons/fa";

const projectData = [
  {
    id: 1,
    title: "E-Commerce Pro",
    category: "React + API",
    icon: <FaShoppingCart />,
    description:
      "Modern online shop with API integration, search, filter, wishlist and responsive UI.",
    github: "#",
    live: "#",
  },
  {
    id: 2,
    title: "Cinema Platform",
    category: "React",
    icon: <FaFilm />,
    description:
      "Movie application with dynamic data, modern cards and beautiful user experience.",
    github: "#",
    live: "#",
  },
  {
    id: 3,
    title: "Book Store",
    category: "React + Tailwind",
    icon: <FaBook />,
    description:
      "Online bookstore with categories, search system and clean modern design.",
    github: "#",
    live: "#",
  },
  {
    id: 4,
    title: "Food Delivery",
    category: "Frontend",
    icon: <FaHamburger />,
    description:
      "Fast food ordering website with attractive UI and mobile responsive design.",
    github: "#",
    live: "#",
  },
  {
    id: 5,
    title: "Portfolio Website",
    category: "React + Tailwind",
    icon: <FaLaptopCode />,
    description:
      "Creative developer portfolio with animations and modern components.",
    github: "#",
    live: "#",
  },
  {
    id: 6,
    title: "Admin Dashboard",
    category: "Dashboard",
    icon: <FaChartLine />,
    description:
      "Analytics dashboard with statistics, charts and professional interface.",
    github: "#",
    live: "#",
  },
];

function Projects() {
  const [search, setSearch] = useState("");
  const [liked, setLiked] = useState([]);

  const filtered = projectData.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  const toggleLike = (id) => {
    if (liked.includes(id)) {
      setLiked(liked.filter((item) => item !== id));
    } else {
      setLiked([...liked, id]);
    }
  };

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#020617] text-white py-24 px-6 relative overflow-hidden"
    >

      {/* background glow */}
      <div className="absolute w-96 h-96 bg-cyan-500/20 blur-3xl rounded-full top-20 left-10"></div>
      <div className="absolute w-96 h-96 bg-purple-500/20 blur-3xl rounded-full bottom-20 right-10"></div>


      <div className="max-w-7xl mx-auto relative z-10">

        <div className="text-center">

          <h2 className="text-5xl md:text-6xl font-black">
            My
            <span className="text-cyan-400"> Projects</span>
          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            Creative projects built with modern technologies 🚀
          </p>

        </div>


        {/* Search */}

        <div className="flex justify-center mt-12">

          <input
            type="text"
            placeholder="Search project..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            className="
            w-full md:w-[500px]
            bg-white/5
            backdrop-blur-xl
            border border-white/10
            rounded-2xl
            px-6 py-4
            outline-none
            focus:border-cyan-400
            transition
            "
          />

        </div>



        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {filtered.map((item)=>(

            <div
              key={item.id}
              className="
              group
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              hover:border-cyan-400/50
              hover:-translate-y-3
              transition duration-500
              shadow-xl
              "
            >


              {/* icon */}

              <div
                className="
                h-52
                rounded-3xl
                bg-gradient-to-br
                from-cyan-500
                to-blue-700
                flex
                items-center
                justify-center
                text-7xl
                group-hover:scale-110
                transition
                "
              >

                {item.icon}

              </div>



              <div className="flex justify-between items-center mt-6">


                <span
                  className="
                  bg-cyan-400/20
                  text-cyan-300
                  px-4 py-1
                  rounded-full
                  text-sm
                  "
                >
                  {item.category}
                </span>



                <button onClick={()=>toggleLike(item.id)}>

                  {
                    liked.includes(item.id)
                    ?
                    <FaHeart className="text-red-500 text-2xl"/>
                    :
                    <FaRegHeart className="text-2xl"/>
                  }

                </button>


              </div>



              <h3 className="text-2xl font-bold mt-5">
                {item.title}
              </h3>


              <p className="text-gray-400 mt-3 leading-relaxed">
                {item.description}
              </p>



              <div className="flex gap-4 mt-7">


                <a
                  href={item.github}
                  className="
                  flex-1
                  bg-white/10
                  py-3
                  rounded-xl
                  flex
                  justify-center
                  items-center
                  gap-2
                  hover:bg-white/20
                  transition
                  "
                >

                  <FaGithub/>
                  Code

                </a>



                <a
                  href={item.live}
                  className="
                  flex-1
                  bg-cyan-400
                  text-black
                  py-3
                  rounded-xl
                  flex
                  justify-center
                  items-center
                  gap-2
                  hover:scale-105
                  transition
                  "
                >

                  <FaExternalLinkAlt/>
                  Demo

                </a>


              </div>


            </div>

          ))}


        </div>



        {
          filtered.length===0 &&
          <div className="text-center mt-20">

            <FaCode className="mx-auto text-5xl text-gray-500"/>

            <h2 className="text-2xl text-gray-400 mt-5">
              Project topilmadi
            </h2>

          </div>
        }


      </div>

    </section>
  );
}

export default Projects;