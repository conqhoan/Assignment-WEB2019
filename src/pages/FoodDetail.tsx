import axios from "axios";
import { Card } from "antd";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";

interface Food {
  id: number;
  name: string;
  price: number;
  category: string;
}

const FoodDetail = () => {
  const { id } = useParams<{ id: string }>();

  const fetchFood = async () => {
    const { data } = await axios.get(`http://localhost:3000/foods/${id}`);
    return data as Food;
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["foods", id],
    queryFn: fetchFood,
    enabled: !!id,
  });

  if (isLoading) return <p>Loading...</p>;
  if (isError || !data) return <p>Error loading data</p>;

  return (
    <Card title={`Food: ${data.name}`} style={{ maxWidth: 500 }}>
      <p>Price: {data.price}</p>
      <p>Category: {data.category}</p>
    </Card>
  );
};

export default FoodDetail;
