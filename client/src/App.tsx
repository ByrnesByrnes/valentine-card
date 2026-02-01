import React, { useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import './App.css';
import { Button, Flex, Modal, theme, Typography } from "antd";
import { MoveButton, StreamHearts } from "./components";
import clsx from "clsx";
import Lottie from "lottie-react";
import { ValentinesDay } from "./components/lottie";


const { Title } = Typography;

interface Position {
	y: number;
	x: number;
}

function App() {
	const containerRef = useRef<HTMLDivElement>(null);
	const { token: { margin } } = theme.useToken();
	const [position, setPosition] = useState<Position>({ x: 0, y: 0 });

	const [open, setOpen] = useState<boolean>(false);
	const [modal, setModal] = useState<boolean>(false);
	const [noModal, setNoModal] = useState<boolean>(false);

	const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
		if (!containerRef.current) return;
		setPosition({ x: e.clientX, y: e.clientY });
	};

	return (
		<div
			style={{
				height: "100vh", width: "100vw",
				background: "radial-gradient(circle,rgba(238, 174, 202, 1) 0%, rgba(148, 187, 233, 1) 100%)",
				padding: "40px 100px",
				overflow: "hidden",
			}}
		>
			<div
				ref={containerRef}
				style={{
					display: "grid",
					placeContent: "center",
					maxWidth: "100%",
					maxHeight: "100%",
					height: "100vh",
					width: "100vw"
				}}
				onMouseMove={handleMouseMove}
			>
				<div onClick={() => setOpen(true)} style={{ "--size": "600px" } as CSSProperties} className={clsx("wrapper", open && "open")}>
					<div className="lid one"></div>
					<div className="lid two"></div>
					<div className="envelope"></div>
					<div className="letter">
						<Flex vertical gap={16}>
							<div>
								<Title style={{ color: "#FF6F77", margin: 0, fontWeight: 400, fontSize: 32 }} className="love-light-regular" level={1}>Will You Be My</Title>
								<Title style={{ color: "#FF6F77", margin: 0, fontSize: 48 }} className="love-light-regular" level={1}>Valentine?</Title>
							</div>
							{open &&
								<Flex gap={margin}>
									<Button
										block
										className="buttons"
										type="primary"
										onClick={() => setModal(true)}
										size="large"
										style={{
											transition: 'none',
											textTransform: "uppercase",
											fontWeight: "bold",
											fontSize: 24
										}}
									>
										Yes
									</Button>
									<MoveButton
										mousePosition={position}
										containerRef={containerRef}
										threshold={140}
										speed={.8}
										block
										type="primary"
										onClick={() => setNoModal(true)}
									/>
									<div style={{ position: "absolute", bottom: 0, pointerEvents: "none", zIndex: -1 }}>
										<Lottie animationData={StreamHearts} loop />
									</div>
								</Flex>
							}
						</Flex>
					</div>
				</div>
				<Modal
					open={modal || noModal}
					centered
					footer={null}
					onCancel={() => {
						setModal(false);
						setNoModal(false);
						setOpen(false);
					}}
					closable={false}
				>
					{noModal ?
						<Title style={{ textAlign: "center" }} level={4}>You thought you had an option?</Title> :
						<Title style={{ textAlign: "center" }} level={4}>Yay!</Title>
					}
					<Lottie animationData={ValentinesDay} loop />
				</Modal>

			</div>
		</div>
	);
}

export default App;
