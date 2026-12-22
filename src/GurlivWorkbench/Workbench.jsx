
import { useEffect, useRef, useState } from "react";
import "./Workbench.css";

const WIDTH = 1440;
const HEIGHT = 900;
const SHELF_SURFACE = 845;

const assets = import.meta.glob(
  "./images/*.{webp,gif,png,jpg,jpeg}",
  {
    eager: true,
    query: "?url",
    import: "default",
  }
);

function getImage(id) {
  const name = id === "cat" ? "cat1" : id;

  return ["gif", "webp", "png", "jpg", "jpeg"]
    .map((ext) => assets[`./images/${name}.${ext}`])
    .find(Boolean);
}

const items = [
  // Wall objects
  {
    id: "introvert",
    x: 400,
    y: 185,
    width: 300,
    z: 2,
    message: "My social battery is currently at 2%.",
  },
  {
    id: "still-life",
    x: 705,
    y: 248,
    width: 250,
    z: 2,
    message: "Currently overthinking something.",
  },
  {
    id: "anxious",
    x: 975,
    y: 285,
    width: 270,
    z: 2,
    message: "Life is beautiful. I have time.",
  },
  {
    id: "idea",
    x: 120,
    y: 350,
    width: 240,
    z: 2,
    message: "book a meeting ",
  },
  {
    id: "flower",
    x: 820,
    y: 35,
    width: 100,
    z: 3,
    message: "Have a lovely day!",
  },

  // Shelf objects
  {
  id: "profile",
  x: 415,
  width: 260,
  z: 3,
  offset: -8,
  message: "Hi, I'm Gurliv!",
},
  {
    id: "romanticise",
    x: 755,
    width: 245,
    z: 3,
    offset: -3,
    message: "Romanticising the little things in life.",
  },
  {
  id: "books",
  x: 1170,
  width: 120,
  z: 8,
  offset: -25,
  message: "Sometimes I like to read ",
},
  {
  id: "plant",
  x: 998,
  width: 210,
  z: 5,
  offset: 1,
  message: "For when I feel like making something.",
},
  {
    id: "cat",
    x: 665,
    width: 165,
    z: 6,
    offset: 10,
    message: "Hi, human!",
  },
  {
    id: "purple-plant",
    x: 200,
    width: 245,
    z: 6,
    offset: 10,
    message: "My little corner of nature.",
  },
];

// Live clock
function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <time
      dateTime={now.toISOString()}
      className="absolute right-[70px] top-[30px]
                 text-right text-[25px] font-normal
                 leading-[1.4] tracking-[4px] text-[#888]"
    >
      {now.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
      })}

      <br />

      {now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
      })}
    </time>
  );
}

// Original wooden shelf
function Shelf() {
  return (
    <svg
      viewBox="0 0 1320 200"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute
                 left-1/2 top-[740px]
                 z-[1] h-[200px] w-[1320px]
                 -translate-x-1/2 select-none
                 overflow-visible
                 drop-shadow-[4px_12px_10px_rgba(35,55,70,0.28)]"
    >
      <image
        href={assets["./images/shelf.webp"]}
        x="0"
        y="0"
        width="1320"
        height="200"
        preserveAspectRatio="none"
      />
    </svg>
  );
}

// Illustrated speech bubble
function IllustratedBubble({
  message,
  isActive,
  below = false,
}) {
  return (
    <span
      aria-hidden={!isActive}
      className={`
        wb-bubble
        ${isActive ? "wb-bubble--visible" : ""}
        ${below ? "wb-bubble--below" : ""}
      `}
    >
      <svg
        className="wb-bubble-shape"
        viewBox="0 0 240 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="
            M 26 9
            Q 72 0 121 6
            Q 195 0 221 21
            Q 238 41 227 70
            Q 216 94 146 94
            L 122 115
            Q 126 97 112 94
            Q 43 101 18 78
            Q 0 60 9 34
            Q 12 18 26 9
            Z
          "
          fill="#FFFDF5"
          stroke="#6C5D48"
          strokeWidth="1.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>

      <span className="wb-bubble-text">
        {message}
      </span>
    </span>
  );
}

// Individual workbench object
function WorkbenchItem({
  item,
  isActive,
  onToggle,
  onHover,
  onLeave,
  onPosterClick,
}) {
  const image = getImage(item.id);

  if (!image) return null;

  const label = item.id.replaceAll("-", " ");

  const tooltipBelow =
    item.y !== undefined && item.y < 100;

  const style = {
    left: item.x,
    width: item.width,
    zIndex: isActive ? 20 : item.z,

    ...(item.y !== undefined
      ? { top: item.y }
      : {
          bottom:
            HEIGHT - SHELF_SURFACE - (item.offset || 0),
        }),
  };

  return (
    <button
      type="button"
      style={style}
      aria-label={`${label}: ${item.message}`}
      aria-expanded={isActive}
      onClick={() => onToggle(item.id)}
      onDoubleClick={() => onPosterClick?.(item.id)}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") {
          onHover(item.id);
        }
      }}
      onPointerLeave={onLeave}
      onFocus={() => onHover(item.id)}
      onBlur={onLeave}
      className="wb-item absolute cursor-pointer
                 select-none border-0 bg-transparent p-0
                 outline-offset-[5px]
                 focus-visible:outline-2
                 focus-visible:outline-[#9466b5]"
    >
      <img
        src={image}
        alt={label}
        draggable={false}
        className="pointer-events-none block
                   h-auto w-full select-none
                   drop-shadow-[5px_7px_5px_rgba(35,55,70,0.22)]"
      />

      <IllustratedBubble
        message={item.message}
        isActive={isActive}
        below={tooltipBelow}
      />
    </button>
  );
}

// Main workbench
export default function Workbench({ onPosterClick }) {
  const host = useRef(null);

  const [scale, setScale] = useState(1);
  const [selected, setSelected] = useState(null);
  const [hovered, setHovered] = useState(null);

  const active = hovered || selected;

  useEffect(() => {
    const element = host.current;

    if (!element) return;

    function resize() {
      const nextScale = Math.min(
        element.clientWidth / WIDTH,
        element.clientHeight / HEIGHT
      );

      if (nextScale > 0) {
        setScale(nextScale);
      }
    }

    const observer = new ResizeObserver(resize);

    observer.observe(element);
    resize();

    return () => observer.disconnect();
  }, []);

  function toggleItem(id) {
    setSelected((previous) =>
      previous === id ? null : id
    );
  }

  function closeMessage() {
    setSelected(null);
    setHovered(null);
  }

  return (
    <section
      ref={host}
      onClick={(event) => {
        if (!event.target.closest("button")) {
          closeMessage();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          closeMessage();
        }
      }}
      className="wb-scene relative isolate h-screen
                 min-h-[300px] w-full overflow-hidden
                 text-[#25211e]
                 max-[800px]:aspect-[1440/900]
                 max-[800px]:h-auto
                 max-[800px]:min-h-0"
    >
      <div
        className="absolute bottom-0 left-1/2
                   z-10 h-[900px] w-[1440px]
                   origin-bottom
                   [font-family:'Bradley_Hand','Comic_Sans_MS',cursive]"
        style={{
          transform: `translateX(-50%) scale(${scale})`,
        }}
      >
        <h1
          className="absolute left-[75px] top-[30px]
                     m-0 text-[32px] font-normal
                     tracking-[7px]"
        >
          zine shelf
        </h1>

        <Clock />

        <Shelf />

        {items.map((item) => (
          <WorkbenchItem
            key={item.id}
            item={item}
            isActive={active === item.id}
            onToggle={toggleItem}
            onHover={setHovered}
            onLeave={() => setHovered(null)}
            onPosterClick={onPosterClick}
          />
        ))}
      </div>
    </section>
  );
}
