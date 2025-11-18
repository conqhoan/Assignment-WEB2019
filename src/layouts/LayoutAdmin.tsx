import { Layout, Menu } from "antd";
import { Link, Outlet } from "react-router-dom";

const { Header, Content } = Layout;

const LayoutAdmin = () => {
  return (
    <Layout>
      <Header>
        <Menu
          theme="dark"
          mode="horizontal"
          selectable={false}
          items={[
            { key: "list", label: <Link to="/foods">List Food</Link> },
            { key: "add", label: <Link to="/foods/add">Add Food</Link> },
          ]}
        />
      </Header>
      <Content style={{ padding: 24 }}>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default LayoutAdmin;
