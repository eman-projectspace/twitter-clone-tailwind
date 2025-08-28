import './App.css';

function App() {
  return (
    <div >
      <div className="container flex mx-auto bg-black text-white my-4 ">
        <div className="first flex flex-col w-32 items-center">

          <div className="sidebar sticky top-0 ">

            <ul className="flex flex-col justify-start  text-2xl space-y-4 w-full font-bold ">
              <li>
                <div className=" justify-start flex ">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="w-8 m-auto bg-transparent "
                  >
                    <path d="M18.244 2.25h3.308l-7.227 8.26 
           8.502 11.24H16.17l-5.214-6.817 
           L4.99 21.75H1.68l7.73-8.835 
           L1.254 2.25H8.08l4.713 6.231zm-1.161 
           17.52h1.833L7.084 4.126H5.117z" />
                  </svg>

                </div>
              </li>

              <li
                className="flex justify-start items-center gap-3 hover:rounded-3xl hover:bg-gray-800 hover:cursor-pointer w-fit   ">
                <span className="material-symbols-outlined text-3xl">
                  home</span>
              </li>
              <li
                className="flex justify-start items-center gap-3 hover:rounded-3xl hover:bg-gray-800 hover:cursor-pointer w-fit">
                <span className="material-symbols-outlined text-3xl">
                  search
                </span>
              </li>
              <li
                className="flex justify-start items-center gap-3 hover:rounded-3xl hover:bg-gray-800 hover:cursor-pointer w-fit">
                <span className="material-symbols-outlined text-3xl">
                  notifications
                </span>
              </li>
              <li
                className="flex justify-start items-center gap-3 hover:rounded-3xl hover:bg-gray-800 hover:cursor-pointer w-fit">
                <span className="material-symbols-outlined text-3xl">
                  mail
                </span>
              </li>
              <li
                className="flex justify-start items-center gap-3 hover:rounded-3xl hover:bg-gray-800 hover:cursor-pointer w-fit ">
                <span className="material-symbols-outlined text-3xl">
                  mood
                </span>
              </li>
              <li
                className="flex justify-start items-center gap-3 hover:rounded-3xl hover:bg-gray-800 hover:cursor-pointer w-fit">
                <span className="material-symbols-outlined text-3xl">
                  person
                </span>
              </li>
              <li
                className="flex justify-start items-center gap-3 hover:rounded-3xl hover:bg-gray-800 hover:cursor-pointer w-fit">
                <span className="material-symbols-outlined text-3xl">
                  more
                </span>
              </li>
              <li
                className="flex justify-start items-center gap-3 hover:rounded-3xl hover:bg-gray-800 hover:cursor-pointer w-fit">
                <span className="material-symbols-outlined text-3xl">
                  post_add
                </span>
              </li>

            </ul>

          </div>


        </div>

        <div className=" second w-full border-[1px] border-x-white border-y-black relative">

          <div
            className="container flex justify-center backdrop-blur-sm bg-black/30 border-gray-500 h-10 border-b-2 sticky top-0 ">
            <div className="left w-1/2 text-center text-sm font-bold relative">
              For You
              <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-14 h-1 bg-blue-500 rounded-full"></div>
            </div>
            <div className="right w-1/2 text-center text-sm font-bold relative">
              Following
            </div>
          </div>

          <div className=" flex items-center gap-2 mb-1 m-5">

            <img className="rounded-full h-10 w-10"
              src="https://pbs.twimg.com/profile_images/1921846875151306752/T2VbQPze_400x400.jpg" alt="" />


            <input className="outline-none border-none bg-transparent text-lg text-gray-700" type="text"
              placeholder="What is happening?" />
          </div>
          <div className="w-2/3 flex justify-start items-center gap-2 m-auto mt-0">
            <div className="text-[rgb(29,155,240)] text-sm">
              <span className="material-symbols-outlined">
                globe_asia
              </span>
            </div>
            <span className="text-[rgb(29,155,240)]"> <b>Everyone can Reply</b></span>
          </div>
          <div className="w-10/12 m-auto flex justify-center mt-3  bg-gray-600 h-[0.5px]"></div>
          <div className="flex  md:w-11/12 m-auto mt-3  gap-3   text-[rgb(29,155,240)] justify-center  mb-5">
            <span className="material-symbols-outlined">
              imagesmode
            </span>
            <span className="material-symbols-outlined">
              gif_box
            </span>
            <span className="material-symbols-outlined">
              mood
            </span>
            <span className="material-symbols-outlined">
              calendar_clock
            </span>
            <span className="material-symbols-outlined">
              location_on
            </span>
            <span>
              <button className="bg-slate-400 text-black md:w-20 w-14  md:ml-16  h-9  font-bold rounded-2xl ">Post</button>
            </span>
          </div>
          <div className="w-full m-auto flex justify-center   bg-gray-600 h-[0.5px]"></div>
          <div className="text-center mt-3 mb-3 text-[rgb(29,155,240)]">Show 350 posts</div>
          <div className="w-full m-auto flex justify-center mt-3  bg-gray-600 h-[0.5px]"></div>

          <div>
            <div className="post flex m-auto w-11/12 mt-5 gap-2">
              <div className="img"><img className="rounded-full h-10 w-10"
                src="https://pbs.twimg.com/profile_images/1686635345603891200/SL3gBzJ-_bigger.jpg" alt="" />
              </div>
              <div className="title"><span><b>Evan</b></span><span className="text-gray-500 hover:underline cursor-pointer">
                @evanjmader·Aug 25</span></div>
            </div>
            <div className="posting w-10/12 md:ml-14 mt-5 m-auto"><img className="rounded-lg"
              src="https://cdn.pixabay.com/photo/2022/09/28/02/46/matrix-7484070_1280.jpg" alt="" />
            </div>
            <div className="text-gray-500 flex justify-between w-9/12 mt-3 m-auto">
              <span className="cursor-pointer material-symbols-outlined">
                mode_comment
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                repeat
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                favorite
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bar_chart_4_bars
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bookmark
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                download
              </span>
            </div>
            <div className="w-full m-auto flex justify-center mt-3  bg-gray-600 h-[0.5px]"></div>
          </div>

          <div>
            <div className="post flex m-auto w-11/12 mt-5 gap-2">
              <div className="img"><img className="rounded-full h-10 w-10"
                src="https://cdn.pixabay.com/photo/2025/08/03/15/10/cat-9752539_1280.jpg" alt="" />
              </div>
              <div className="title"><span><b>Noor</b></span><span className="text-gray-500 hover:underline cursor-pointer">
                @noor·Aug 22</span></div>
            </div>
            <div className="posting w-10/12 md:ml-14 mt-5 m-auto"> <img className="rounded-lg"
              src="https://media.istockphoto.com/id/2204467263/photo/amazing-views-and-peaceful-tropical-scenery-in-el-salvador.webp?b=1&s=612x612&w=0&k=20&c=jETxz6RPvKXPYv8fPTX-8wZVIPrJgFpymZM-JgYiEEo="
              alt="" />
            </div>
            <div className="text-gray-500 flex justify-between w-9/12 mt-3 m-auto">
              <span className="cursor-pointer material-symbols-outlined">
                mode_comment
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                repeat
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                favorite
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bar_chart_4_bars
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bookmark
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                download
              </span>
            </div>
            <div className="w-full m-auto flex justify-center mt-3  bg-gray-600 h-[0.5px]"></div>
          </div>

          <div>
            <div className="post flex m-auto w-11/12 mt-5 gap-2">
              <div className="img"><img className="rounded-full h-10 w-10"
                src="https://cdn.pixabay.com/photo/2025/08/03/15/10/cat-9752539_1280.jpg" alt="" />
              </div>
              <div className="title"><span><b>Evan</b></span><span className="text-gray-500 hover:underline cursor-pointer">
                @evanjmader·Aug 25</span></div>
            </div>
            <div className="posting w-10/12 md:ml-14 mt-5 m-auto"><img className="rounded-lg"
              src="https://media.istockphoto.com/id/1394440950/photo/natural-view-cosmos-filed-and-sunset-on-garden-background.webp?b=1&s=612x612&w=0&k=20&c=o3n-h2j4aBnaDqKeY-876cTRm1DLOsZcCjcfDZf_9TQ="
              alt="" />
            </div>
            <div className="text-gray-500 flex justify-between w-9/12 mt-3 m-auto">
              <span className="cursor-pointer material-symbols-outlined">
                mode_comment
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                repeat
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                favorite
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bar_chart_4_bars
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bookmark
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                download
              </span>
            </div>
            <div className="w-full m-auto flex justify-center mt-3  bg-gray-600 h-[0.5px]"></div>
          </div>
          <div>
            <div className="post flex m-auto w-11/12 mt-5 gap-2">
              <div className="img"><img className="rounded-full h-10 w-10"
                src="https://pbs.twimg.com/profile_images/1686635345603891200/SL3gBzJ-_bigger.jpg" alt="" />
              </div>
              <div className="title"><span><b>Evan</b></span><span className="text-gray-500 hover:underline cursor-pointer">
                @evanjmader·Aug 25</span></div>
            </div>
            <div className="posting w-10/12 md:ml-14 mt-5 m-auto"><img className="rounded-lg"
              src="https://cdn.pixabay.com/photo/2015/12/04/14/05/code-1076536_1280.jpg" alt="" />
            </div>
            <div className="text-gray-500 flex justify-between w-9/12 mt-3 m-auto">
              <span className="cursor-pointer material-symbols-outlined">
                mode_comment
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                repeat
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                favorite
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bar_chart_4_bars
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bookmark
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                download
              </span>
            </div>
            <div className="w-full m-auto flex justify-center mt-3  bg-gray-600 h-[0.5px]"></div>
          </div>
          <div>
            <div className="post flex m-auto w-11/12 mt-5 gap-2">
              <div className="img"><img className="rounded-full h-10 w-10"
                src="https://pbs.twimg.com/profile_images/1686635345603891200/SL3gBzJ-_bigger.jpg" alt="" />
              </div>
              <div className="title"><span><b>Evan</b></span><span className="text-gray-500 hover:underline cursor-pointer">
                @evanjmader·Aug 25</span></div>
            </div>
            <div className="posting w-10/12 md:ml-14 mt-5 m-auto"><img className="rounded-lg"
              src="https://pbs.twimg.com/media/GzKKn0eXIAAgJM9?format=jpg&name=900x900" alt="" />
            </div>
            <div className="text-gray-500 flex justify-between w-9/12 mt-3 m-auto">
              <span className="cursor-pointer material-symbols-outlined">
                mode_comment
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                repeat
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                favorite
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bar_chart_4_bars
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                bookmark
              </span>
              <span className="cursor-pointer material-symbols-outlined">
                download
              </span>
            </div>
            <div className="w-full m-auto flex justify-center mt-3  bg-gray-600 h-[0.5px]"></div>
          </div>
        </div>


        <div className="md:block hidden relative">
          <div className="third w-full  flex justify-center flex-col gap-4 items-center sticky top-0">
            <div
              className="search w-11/12  border-[1px] flex justify-center rounded-full items-center h-10 border-gray-500 gap-2  ">
              <span className="material-symbols-outlined py-2 font-thin text-2xl  bg-transparent">
                search
              </span>
              <input type="text" placeholder="Search" className="w-3/4 bg-transparent text-white  outline-none  " />
            </div>

            <div className="ox  p-3 w-11/12  rounded-lg border-[1px]  border-gray-500">
              <h1 className="font-bold text-xl py-2">Subscribe to Premium</h1>
              <h3 className="font-medium">Subscribe to unlock new features and if eligible,receive a share</h3>
              <button className=" rounded-full font-semibold px-5 py-1 mt-5   bg-[rgb(29,155,240)]">Subscribe</button>
            </div>

            <div className="box p-3 rounded-xl border-[1px] w-11/12 border-gray-500">
              <h1 className="font-bold text-xl mb-4">Today's News</h1>
              <div className="py-2">
                <h3 className="font-semibold">Israeli Strike Slays Journalists, Paramedics at Gaza Hospital</h3>
                <h6 className="text-gray-500">4 hours ago · News · 167.3K posts</h6>
              </div>
              <div className="py-2">
                <h3 className="font-semibold ">Arsenal Leads Tottenham's Chase for Hincapié</h3>
                <h6 className="text-gray-500">12 hours ago · Sports · 54.2K posts</h6>
              </div>
              <div className="py-2">
                <h3 className="font-semibold">Chanyeol's 'Upside Down' Album Shatters Records with Electrifying Rock Vibes</h3>
                <h6 className="text-gray-500">
                  2 days ago · Entertainment · 82.5K posts</h6>
              </div>
            </div>


            <div className="box p-3 rounded-xl border-[1px] w-11/12 border-gray-500">
              <h1 className="font-bold text-xl mb-4">What’s happening</h1>
              <div className="py-2">
                <p className="text-gray-500">Trending in Pakistan</p>
                <h6 className="text-white font-bold">#มารีเบรินเนอร์</h6>
                <p className="text-gray-500">128K posts</p>

              </div>
              <div className="py-2">
                <p className="text-gray-500">Trending in Pakistan</p>
                <h6 className="text-white font-bold">#yks2025</h6>
                <p className="text-gray-500">32K posts</p>

              </div>
              <div className="py-2">
                <p className="text-gray-500">Sports · Trending</p>
                <h6 className="text-white font-bold">Mbappe</h6>
                <p className="text-gray-500">24K posts</p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
