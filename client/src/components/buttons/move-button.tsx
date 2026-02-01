import { Button, Modal, Typography, type ButtonProps } from "antd";
import React, { useEffect, useRef, useState, type PropsWithChildren, type RefObject } from "react";
import theHell from "../media/wtf-looka-at-you.gif";
import ohReally from "../media/oh-really.gif";
import steveHarvey from "../media/ohno-smh.gif";

const { Title } = Typography;

interface Position {
    y: number;
    x: number;
}

const CHASE_THRESHOLD_MS = 1500; // 3 seconds chasing triggers modal

interface Props extends PropsWithChildren, ButtonProps {
    containerRef: RefObject<HTMLDivElement | null>;
    mousePosition: Position;
    threshold: number;
    speed: number;
}

const MoveButton = ({ containerRef, speed = 0.2, threshold = 60, mousePosition, ...rest }: Props) => {
    const buttonRef = useRef<HTMLButtonElement>(null);
    const [position, setPosition] = useState<Position>({ x: 0, y: 0 });
    const animationFrameRef = useRef<number>(0);
    const mousePositionRef = useRef<Position>(mousePosition);
    const [modal, setModal] = useState<boolean>(false);
    const [count, SetCount] = useState<number>(0);

    // Tracks when chasing started
    const lastChaseStartRef = useRef<number | null>(null);
    // Ensures modal triggers once per chase session
    const hasTriggeredModalRef = useRef(false);

    // Update ref when mousePosition changes (doesn't trigger rerender)
    useEffect(() => {
        mousePositionRef.current = mousePosition;
    }, [mousePosition]);

    useEffect(() => {
        if (!buttonRef.current || !containerRef?.current) return;

        let isAnimating = true;

        const animate = () => {
            if (!isAnimating || !buttonRef.current || !containerRef?.current) return;

            const containerRect = containerRef.current.getBoundingClientRect();
            const buttonRect = buttonRef.current.getBoundingClientRect();

            const buttonCenterX = buttonRect.left + buttonRect.width / 2;
            const buttonCenterY = buttonRect.top + buttonRect.height / 2;

            const dx = buttonCenterX - mousePositionRef.current.x;
            const dy = buttonCenterY - mousePositionRef.current.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < threshold) {
                // --- CHASE DETECTION ---
                if (lastChaseStartRef.current === null) {
                    lastChaseStartRef.current = performance.now();
                } else {
                    const elapsed = performance.now() - lastChaseStartRef.current;
                    if (!hasTriggeredModalRef.current && elapsed > CHASE_THRESHOLD_MS && count <= 2) {
                        hasTriggeredModalRef.current = true;
                        setModal(true); // trigger your modal
                        console.log("Counter: ",);
                    }
                }

                const force = (threshold - distance) / threshold;

                setPosition((prev) => {
                    let moveX = dx * force * speed;
                    let moveY = dy * force * speed;

                    let newX = prev.x + moveX;
                    let newY = prev.y + moveY;

                    const maxX = (containerRect.width - buttonRect.width) / 2;
                    const minX = -maxX;
                    const maxY = (containerRect.height - buttonRect.height) / 2;
                    const minY = -maxY;

                    // If hitting vertical wall, cancel X movement
                    if (newX > maxX || newX < minX) {
                        moveX = 0;
                        newX = prev.x;
                    }

                    // If hitting horizontal wall, cancel Y movement
                    if (newY > maxY || newY < minY) {
                        moveY = 0;
                        newY = prev.y;
                    }

                    newX = prev.x + moveX;
                    newY = prev.y + moveY;

                    return { x: newX, y: newY };
                });
            } else {
                // reset chase timer if mouse moves away
                lastChaseStartRef.current = null;
                hasTriggeredModalRef.current = false;
            }

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            isAnimating = false;
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [threshold, speed, containerRef]);

    return (
        <>
            <Button
                size="large"
                className="buttons"
                style={{
                    transform: `translate(${position.x}px, ${position.y}px)`,
                    transition: 'none',
                    textTransform: "uppercase",
                    fontWeight: "bold",
                    fontSize: 24
                }}
                ref={buttonRef}
                {...rest}
                disabled={count > 2}>
                {count > 2 ? "Click YES!!!" : "No"}
            </Button>
            <Modal
                open={modal && count <= 2}
                centered
                footer={null}
                onCancel={() => {
                    setModal(false);
                    SetCount(count + 1);
                }}
                closable={false}
                style={{ textAlign: "center" }}
            >
                {count === 0 &&
                    <>
                        <img src={ohReally} style={{ display: "block", maxWidth: "100%", margin: "auto" }} />
                        <Title style={{ marginTop: 16, marginBottom: 0 }} level={4}>
                            Nahhh you must be playin... Lets try this again
                        </Title>
                    </>
                }

                {count === 1 &&
                    <>
                        <img src={theHell} style={{ display: "block", maxWidth: "100%", margin: "auto" }} />
                        <Title style={{ marginTop: 16, marginBottom: 0 }} level={4}>
                            Oh.. so you still playin I see... Once again lets try again
                        </Title>
                    </>
                }

                {count === 2 &&
                    <>
                        <img src={steveHarvey} style={{ display: "block", maxWidth: "100%", margin: "auto" }} />
                        <Title style={{ marginTop: 16, marginBottom: 0 }} level={4}>
                            I'm done with you
                        </Title>
                    </>
                }
            </Modal>
        </>
    );
};

export default MoveButton;
