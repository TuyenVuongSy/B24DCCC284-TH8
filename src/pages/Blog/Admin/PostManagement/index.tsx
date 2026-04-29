import React, { useState } from 'react';
import { useModel } from 'umi';
import { Table, Button, Space, Tag, Popconfirm, Modal, Form, Input, Select, message, Row, Col, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { BlogPost } from '@/models/blogPosts';

const { Title } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const PostManagement = () => {
  const { posts, addPost, updatePost, deletePost } = useModel('blogPosts');
  const { tags } = useModel('blogTags');

  const [searchText, setSearchText] = useState('');
  const [filterStatus, setFilterStatus] = useState<string | null>(null);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  // Filter and search
  const filteredPosts = posts.filter(post => {
    const matchSearch = post.title.toLowerCase().includes(searchText.toLowerCase());
    const matchStatus = filterStatus ? post.status === filterStatus : true;
    return matchSearch && matchStatus;
  });

  const handleAdd = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: BlogPost) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string) => {
    deletePost(id);
    message.success('Xóa bài viết thành công!');
  };

  const handleOk = () => {
    form.validateFields().then(values => {
      if (editingId) {
        updatePost(editingId, { ...values, id: editingId, views: posts.find(p => p.id === editingId)?.views || 0, createdAt: posts.find(p => p.id === editingId)?.createdAt || new Date().toISOString() });
        message.success('Cập nhật bài viết thành công!');
      } else {
        const newPost: BlogPost = {
          ...values,
          id: Date.now().toString(),
          views: 0,
          createdAt: new Date().toISOString(),
          author: 'Admin', // Default author
        };
        addPost(newPost);
        message.success('Thêm bài viết thành công!');
      }
      setIsModalVisible(false);
    });
  };

  const columns = [
    {
      title: 'Tiêu đề',
      dataIndex: 'title',
      key: 'title',
      width: '30%',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'Published' ? 'green' : 'orange'}>
          {status === 'Published' ? 'Đã đăng' : 'Nháp'}
        </Tag>
      ),
    },
    {
      title: 'Thẻ',
      dataIndex: 'tags',
      key: 'tags',
      render: (postTags: string[]) => (
        <>
          {postTags.map(tag => (
            <Tag color="blue" key={tag}>{tag}</Tag>
          ))}
        </>
      ),
    },
    {
      title: 'Lượt xem',
      dataIndex: 'views',
      key: 'views',
      sorter: (a: BlogPost, b: BlogPost) => a.views - b.views,
    },
    {
      title: 'Ngày tạo',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleDateString('vi-VN'),
      sorter: (a: BlogPost, b: BlogPost) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: BlogPost) => (
        <Space size="middle">
          <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small" />
          <Popconfirm title="Bạn có chắc muốn xóa bài viết này?" onConfirm={() => handleDelete(record.id)}>
            <Button type="primary" danger icon={<DeleteOutlined />} size="small" />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', backgroundColor: '#fff', borderRadius: 8 }}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={3} style={{ margin: 0 }}>Quản lý Bài viết</Title>
        </Col>
        <Col>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            Thêm bài viết mới
          </Button>
        </Col>
      </Row>

      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col xs={24} md={8}>
          <Input.Search
            placeholder="Tìm kiếm theo tiêu đề..."
            onChange={e => setSearchText(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} md={8}>
          <Select
            placeholder="Lọc theo trạng thái"
            style={{ width: '100%' }}
            allowClear
            onChange={value => setFilterStatus(value)}
          >
            <Option value="Published">Đã đăng</Option>
            <Option value="Draft">Nháp</Option>
          </Select>
        </Col>
      </Row>

      <Table
        columns={columns}
        dataSource={filteredPosts}
        rowKey="id"
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingId ? 'Sửa bài viết' : 'Thêm bài viết mới'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={() => setIsModalVisible(false)}
        width={800}
      >
        <Form form={form} layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="title" label="Tiêu đề" rules={[{ required: true, message: 'Vui lòng nhập tiêu đề!' }]}>
                <Input placeholder="Nhập tiêu đề bài viết" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="slug" label="Slug" rules={[{ required: true, message: 'Vui lòng nhập slug!' }]}>
                <Input placeholder="nhap-tieu-de-bai-viet" />
              </Form.Item>
            </Col>
          </Row>
          
          <Form.Item name="summary" label="Tóm tắt" rules={[{ required: true, message: 'Vui lòng nhập tóm tắt!' }]}>
            <TextArea rows={2} placeholder="Nhập tóm tắt bài viết" />
          </Form.Item>
          
          <Form.Item name="thumbnail" label="Ảnh đại diện (URL)" rules={[{ required: true, message: 'Vui lòng nhập URL ảnh!' }]}>
            <Input placeholder="https://example.com/image.jpg" />
          </Form.Item>
          
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="tags" label="Thẻ (Tags)" rules={[{ required: true, message: 'Vui lòng chọn ít nhất 1 thẻ!' }]}>
                <Select mode="multiple" placeholder="Chọn thẻ">
                  {tags.map(tag => (
                    <Option key={tag.id} value={tag.name}>{tag.name}</Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="status" label="Trạng thái" rules={[{ required: true, message: 'Vui lòng chọn trạng thái!' }]}>
                <Select placeholder="Chọn trạng thái">
                  <Option value="Draft">Nháp</Option>
                  <Option value="Published">Đã đăng</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item name="content" label="Nội dung (Markdown)" rules={[{ required: true, message: 'Vui lòng nhập nội dung!' }]}>
            <TextArea rows={10} placeholder="Nhập nội dung bài viết dưới dạng Markdown..." style={{ fontFamily: 'monospace' }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default PostManagement;
