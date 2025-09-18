import {
  Button,
  Typography,
  Popconfirm,
  Modal,
  Form,
  Input,
  Checkbox,
  Card,
} from "antd";
import { memo, useEffect, useState } from "react";
import { type FormProps } from "antd";
import { api } from "../../api";
import type { DataType, FieldType } from "../../types";

const User = () => {
  const [data, setData] = useState<DataType[]>([]);
  const [reload, setReload] = useState(false);
  const [form] = Form.useForm();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<DataType | null>(null);

  

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    try {
        if(editingItem){
      await api.put(`/blog/${editingItem.id}`, values);

        }else{
            await api.post(`/blog`, values);

        }
      handleCancel();
      form.resetFields();
      setReload((p) => !p);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await api.get("/blog");
        setData(response.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [reload]);

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/blog/${id}`);
      setReload((p) => !p);
    } catch (err) {}
  };

  const handleUptade = (item: DataType)=>{
    setEditingItem(item)
    form.setFieldsValue(item)
    showModal();
  }

  return (
    <div className="container mx-auto py-6">
      <div className="bg-slate-200 p-4 rounded-lg flex justify-between">
        <Typography.Title level={3}>User CRUD</Typography.Title>
        <Button onClick={showModal} type="primary">
          +
        </Button>
      </div>


      <Modal open={isModalOpen} onCancel={handleCancel} footer={false}>
        <Typography.Title level={3}>Create User</Typography.Title>
        <Form
          name="basic"
          form={form}
          initialValues={{ gender: false }}
          onFinish={onFinish}
          layout="vertical"
          autoComplete="off"
        >
          <Form.Item<FieldType>
            label="Familya"
            name="fname"
            rules={[{ required: true, message: "Familyani kiriting" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item<FieldType>
            label="Ismingiz"
            name="lname"
            rules={[{ required: true, message: "Ismni kiriting" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item<FieldType>
            label="Telefon raqam"
            name="phone"
            rules={[{ required: true, message: "Telefon raqamni kiriting" }]}
          >
            <Input />
          </Form.Item>
          <Form.Item<FieldType> label="Jinsi" name="gender" valuePropName="checked">
            <Checkbox>Erkak</Checkbox>
          </Form.Item>
          <Form.Item<FieldType>
            label="Tug‘ilgan sana"
            name="birhtDate"
            rules={[{ required: true, message: "Tug‘ilgan sanani kiriting" }]}
          >
            <Input />
          </Form.Item>

          <Form.Item label={null}>
            <Button className="w-full" type="primary" htmlType="submit">
              Submit
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        {data.map((user) => (
          <Card
            key={user.id}
            title={`${user.fname} ${user.lname}`}
            extra={
              <Popconfirm
                title="Delete"
                description="Haqiqatan ham o‘chirasizmi?"
                onConfirm={() => handleDelete(user.id)}
                okText="Ha"
                cancelText="Yo‘q"
              >
                <Button danger size="small">
                  Delete
                </Button>
                <Button  size="small" onClick={()=> handleUptade(user)}>
                  Update
                </Button>
              </Popconfirm>
            }
          >
            <p>
              <strong>Telefon:</strong> {user.phone}
            </p>
            <p>
              <strong>Jinsi:</strong> {user.gender ? "Erkak" : "Ayol"}
            </p>
            <p>
              <strong>Tug‘ilgan sana:</strong> {user.birhtDate}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default memo(User);
