import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Table, Button, Popconfirm, Space, message } from "antd";
import { Link } from "react-router-dom";

interface Food {
  id: number;
  name: string;
  price: number;
  category: string;
}

const FoodList = () => {
  const queryClient = useQueryClient();

  const fetchFoods = async () => {
    const { data } = await axios.get("http://localhost:3000/foods");
    return data as Food[];
  };

  const deleteFoodApi = async (id: number) => {
    await axios.delete(`http://localhost:3000/foods/${id}`);
    return id;
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["foods"],
    queryFn: fetchFoods,
  });

  const deleteMutation = useMutation({
    mutationFn: deleteFoodApi,
    onSuccess: () => {
      message.success("Delete successful");
      queryClient.invalidateQueries({ queryKey: ["foods"] });
    },
    onError: () => message.error("Delete failed"),
  });

  const handleDelete = (id: number) => deleteMutation.mutate(id);

  const columns = [
    { title: "Name", dataIndex: "name" },
    { title: "Price", dataIndex: "price" },
    { title: "Category", dataIndex: "category" },
    {
      title: "Actions",
      render: (_: any, record: Food) => (
        <Space>
          <Link to={`/foods/${record.id}`}>Detail</Link>
          <Popconfirm title="Delete?" onConfirm={() => handleDelete(record.id)}>
            <Button danger>Delete</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  if (isLoading) return <p>Loading...</p>;
  if (isError || !data) return <p>Error loading data</p>;

  return (
    <div>
      <h2>Food List</h2>
      <Table rowKey="id" columns={columns} dataSource={data} />
    </div>
  );
};

export default FoodList;
