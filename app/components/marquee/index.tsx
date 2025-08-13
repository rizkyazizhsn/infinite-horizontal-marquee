import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import React, { useMemo, useRef, type FC } from "react";

type MarqueeProps = {
  children: React.ReactNode;
  isReversed?: boolean;
  className?: string;
  speed?: number;
  gap?: string;
};

const Marquee: FC<MarqueeProps> = ({
  children,
  isReversed = false,
  className,
  speed = 1,
  gap = "1rem",
}: MarqueeProps) => {
  const movingContainer = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<GSAPTimeline>(gsap.timeline());
  const timelineTimeScaleTweenRef = useRef<GSAPTween>(
    gsap.to(timelineRef.current, { timeScale: 1 })
  );

  const childrenArray = React.Children.toArray(children);
  const DUPLICATED_CHILDREN = [
    ...childrenArray,
    ...childrenArray,
    ...childrenArray,
  ];

  useGSAP(
    () => {
      if (!movingContainer.current || !timelineRef.current) return;
      const setupInfiniteMarquee = () => {
        gsap.set(movingContainer.current, {
          xPercent: isReversed ? -50 : 0,
        });

        const tl = gsap.timeline({
          defaults: { ease: "none", repeat: -1 },
        });

        tl.to(movingContainer.current, {
          xPercent: isReversed ? 0 : -50,
          duration: 20 / speed,
        }).set(movingContainer.current, {
          xPercent: isReversed ? -50 : 0,
        });
      };

      setupInfiniteMarquee();
    },
    { dependencies: [isReversed, speed] }
  );

  const handleMouseEnter = () => {
    if (!timelineRef.current) return;
    timelineRef.current.pause();
    timelineRef.current.timeScale(0);
  };

  const handleMouseLeave = () => {
    if (!timelineRef.current) return;
    timelineTimeScaleTweenRef.current?.kill();
    timelineTimeScaleTweenRef.current = gsap.to(timelineRef.current, {
      timeScale: 1,
      duration: 0.2,
      ease: "power1.in",
    });
    timelineRef.current.play();
  };

  const itemLIst = useMemo(
    () =>
      DUPLICATED_CHILDREN.map((child, index) => (
        <div key={`marquee-item-${index}`} className="flex-shrink-0">
          {child}
        </div>
      )),
    [DUPLICATED_CHILDREN]
  );

  return (
    <div
      className={["max-w-full select-none overflow-hidden", className].join(
        " "
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        ref={movingContainer}
        className="flex items-center"
        style={{
          width: "fit-content",
          willChange: "transform",
        }}
      >
        {itemLIst}
        {itemLIst}
      </div>
    </div>
  );
};

export default Marquee;
