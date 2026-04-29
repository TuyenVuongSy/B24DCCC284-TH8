import React, { useState } from 'react';
import { useModel } from 'umi';
import { Table, Button, Space, Popconfirm, Modal, Form, Input, message, Row, Col, Typography } from 'antd';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';
import { BlogTag } from '@/models/blogTags';

const { Title } = Typography;

const TagManagement = () => {
  const { tags, addTag, updateTag, deleteTag } = useModel('blogTags');
  const { posts } = useModel('blogPosts');

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form] = Form.useForm();

  const handleAdd = () => {
    setEditingId(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (record: BlogTag) => {
    setEditingId(record.id);
    form.setFieldsValue(record);
    setIsModalVisible(true);
  };

  const handleDelete = (id: string, name: string) => {
    // Check if tag is used
    const isUsed = posts.some(post => post.tags.includes(name));
    if (isUsed) {
      message.error(`Không thể xóa thẻ "${name}" vì đang có bài viết sử dụng!`);
      return;
    }
    
    deleteTag(id);
    message.success('Xóa thẻ thành công!');
  };

  const handleOk = () => {
    form.validateFields().then(values => {
      // Check for duplicate name
      const isDuplicate = tags.some(tag => tag.name.toLowerCase() === values.name.toLowerCase() && tag.id !== editingId);
      if (isDuplicate) {
        message.error('Tên thẻ đã tồn tại!');
        return;
      }

      if (editingId) {
        // If name changed, we should ideally update it in posts too, but for simplicity here we just update tag model
        // A better approach is to use Tag IDs in posts, but since we used Tag Names:
        const oldTag = tags.find(t => t.id === editingId);
        if (oldTag && oldTag.name !== values.name) {
           message.warning('Lưu ý: Bạn đã đổi tên thẻ, có thể cần cập nhật lại trong các bài viết đang sử dụng.');
        }
        
        updateTag(editingId, { ...values, id: editingId });
        message.success('Cập nhật thẻ thành công!');
      } else {
        const newTag: BlogTag = {
          ...values,
          id: Date.now().toString(),
        };
        addTag(newTag);
        message.success('Thêm thẻ thành công!');
      }
      setIsModalVisible(false);
    });
  };

  const columns = [
    {
      title: 'Tên thẻ',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: 'Số bài viết sử dụng',
      key: 'usageCount',
      render: (_: any, record: BlogTag) => {
        const count = posts.filter(post => post.tags.includes(record.name)).length;
        return <span>{count} bài viết</span>;
      }
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: BlogTag) => {
        const count = posts.filter(post => post.tags.includes(record.name)).length;
        return (
          <Space size="middle">
            <Button type="primary" icon={<EditOutlined />} onClick={() => handleEdit(record)} size="small" />
            <Popconfirm 
              title={count > 0 ? "Thẻ này đang được sử dụng. Không thể xóa!" : "Bạn có chắc muốn xóa thẻ này?"} 
              onConfirm={() => count === 0 && handleDelete(record.id, record.name)}
              disabled={count > 0}
            >
              <Button type="primary" danger icon={<DeleteOutlined />} size="small" disabled={count > 0} />
            </Popconfirm>
          </Space>
        );
      },
    },
  ];

  return (
    <div style={{ padding: '24px', backgroundColor: '#fff', borderRadius: 8, maxWidth: 800 }}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={3} style={{ margin: 0 }}>Quản lý Thẻ (Tags)</Title>
        </Col>
        <Col>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            Thêm thẻ mới
          </Button>
        </Col>
      </Row>

      <Table
        columns={columns}
        dataSource={tags}
        rowKey="id"
        pagination={false}
      />

      <Modal
        title={editingId ? 'Sửa thẻ' : 'Thêm thẻ mới'}
        visible={isModalVisible}
        onOk={handleOk}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical">
          <Form.Item 
            name="name" 
            label="Tên thẻ" 
            rules={[{ required: true, message: 'Vui lòng nhập tên thẻ!' }]}
          >
            <Input placeholder="Nhập tên thẻ (VD: React, Node.js)" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default TagManagement;
