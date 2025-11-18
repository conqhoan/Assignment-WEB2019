import axios from "axios";
import { Button, Form, Input, InputNumber, Select, message } from "antd";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

interface Food {
  name: string;
  price: number;
  category: string;
}

const FoodAdd = () => {
  const [form] = Form.useForm<Food>();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const addFoodApi = async (food: Food) => {
    const { data } = await axios.post("http://localhost:3000/foods", food);
    return data;
  };

  const mutation = useMutation({
    mutationFn: addFoodApi,
    onSuccess: () => {
      message.success("Add successful");
      queryClient.invalidateQueries({ queryKey: ["foods"] });
      navigate("/foods");
    },
    onError: () => message.error("Add failed"),
  });

  return (
    <div style={{ maxWidth: 600 }}>
      <h2>Add Food</h2>

      <Form
        form={form}
        layout="vertical"
        onFinish={(values) => mutation.mutate(values)}
        initialValues={{ price: 0, category: "Fast Food" }}
      >
        <Form.Item label="Name" name="name">
          <Input />
        </Form.Item>

        <Form.Item label="Price" name="price">
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item label="Category" name="category">
          <Select
            options={[
              { value: "Fast Food", label: "Fast Food" },
              { value: "Japanese", label: "Japanese" },
              { value: "Vietnamese", label: "Vietnamese" },
            ]}
          />
        </Form.Item>

        <Button type="primary" htmlType="submit">
          Add
        </Button>
      </Form>
    </div>
  );
};

export default FoodAdd;
