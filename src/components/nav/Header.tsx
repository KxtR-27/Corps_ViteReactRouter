import { HomeTwoTone, EditTwoTone, CheckCircleTwoTone } from "@ant-design/icons";
import { Menu } from "antd";
import { useState, type SetStateAction } from "react";
import { Outlet, Link } from "react-router-dom";

const Header = () => {
	const [current, setCurrent] = useState("h");
	const onClick = (e: { key: SetStateAction<string> }) => {
		console.log("click ", e);
		setCurrent(e.key);
	};
	return (
		<>
			{/* Ignore the Ant Design, this is not something you have to learn */}
			<Menu onClick={onClick} selectedKeys={[current]} mode="horizontal">
				<Menu.Item key="h" icon={<HomeTwoTone />}>
					<Link to="/">Home</Link>
				</Menu.Item>
				<Menu.Item key="r" icon={<EditTwoTone />} style={{ marginLeft: "auto" }}>
					<Link to="/register">Register</Link>
				</Menu.Item>
				<Menu.Item key="l" icon={<CheckCircleTwoTone />}>
					<Link to="/login">Login</Link>
				</Menu.Item>
			</Menu>
			<Outlet />
		</>
	);
};
export default Header;
