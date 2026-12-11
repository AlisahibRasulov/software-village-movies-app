import { NavLink, Outlet } from "react-router-dom";

const ContentTabs = ({ type }) => {
  const activeClass = "text-white border-b-2 border-green-500 pb-2";

  const inactiveClass = "text-gray-500 pb-2";

  return (
    <div className="w-full py-8 px-6 md:px-16">
      <div className="flex gap-6">
        {type === "Series" && (
          <NavLink
            to="episodes"
            className={({ isActive }) =>
              isActive ? activeClass : inactiveClass
            }
          >
            Episodes
          </NavLink>
        )}

        <NavLink
          to="universe"
          className={({ isActive }) =>
            isActive ? activeClass : inactiveClass
          }
        >
          Universe
        </NavLink>

        <NavLink
          to="similar"
          className={({ isActive }) =>
            isActive ? activeClass : inactiveClass
          }
        >
          Similar
        </NavLink>

        <NavLink
          to="reviews"
          className={({ isActive }) =>
            isActive ? activeClass : inactiveClass
          }
        >
          Reviews
        </NavLink>
      </div>

      <div className="mt-6">
        <Outlet />
      </div>
    </div>
  );
};

export default ContentTabs;