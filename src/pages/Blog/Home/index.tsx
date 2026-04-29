import React, { useState, useEffect, useMemo } from 'react';
import { useModel, history } from 'umi';
import { Card, Row, Col, Input, Tag, Pagination, Typography, Space, Divider } from 'antd';
import { SearchOutlined, EyeOutlined, CalendarOutlined, UserOutlined } from '@ant-design/icons';
import debounce from 'lodash/debounce';

const { Title, Paragraph, Text } = Typography;

const Home = () => {
  const { posts } = useModel('blogPosts');
  const { tags } = useModel('blogTags');

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 9;

  // Debounced search handler
  const handleSearch = useMemo(
    () =>
      debounce((value: string) => {
        setSearchTerm(value);
        setCurrentPage(1);
      }, 300),
    []
  );

  // Filter posts
  const filteredPosts = posts.filter((post) => {
    const matchStatus = post.status === 'Published';
    const matchSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchTag = selectedTag ? post.tags.includes(selectedTag) : true;
    return matchStatus && matchSearch && matchTag;
  });

  const paginatedPosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
      <Row justify="space-between" align="middle" style={{ marginBottom: 24 }}>
        <Col>
          <Title level={2} style={{ margin: 0 }}>Bài viết mới nhất</Title>
        </Col>
        <Col xs={24} md={8}>
          <Input
            placeholder="Tìm kiếm bài viết..."
            prefix={<SearchOutlined />}
            onChange={(e) => handleSearch(e.target.value)}
            allowClear
            size="large"
            style={{ borderRadius: 8 }}
          />
        </Col>
      </Row>

      {/* Tag Filter */}
      <div style={{ marginBottom: 24 }}>
        <Space wrap>
          <Text strong>Lọc theo thẻ:</Text>
          <Tag.CheckableTag
            checked={selectedTag === null}
            onChange={() => {
              setSelectedTag(null);
              setCurrentPage(1);
            }}
          >
            Tất cả
          </Tag.CheckableTag>
          {tags.map((tag) => (
            <Tag.CheckableTag
              key={tag.id}
              checked={selectedTag === tag.name}
              onChange={() => {
                setSelectedTag(tag.name);
                setCurrentPage(1);
              }}
            >
              {tag.name}
            </Tag.CheckableTag>
          ))}
        </Space>
      </div>

      <Row gutter={[24, 24]}>
        {paginatedPosts.map((post) => (
          <Col xs={24} sm={12} lg={8} key={post.id}>
            <Card
              hoverable
              cover={<img alt={post.title} src={post.thumbnail} style={{ height: 200, objectFit: 'cover' }} />}
              onClick={() => history.push(`/post/${post.id}`)}
              style={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 12, overflow: 'hidden' }}
              bodyStyle={{ flex: 1, display: 'flex', flexDirection: 'column' }}
            >
              <Title level={4} style={{ marginBottom: 8 }}>{post.title}</Title>
              <Paragraph type="secondary" ellipsis={{ rows: 3 }} style={{ flex: 1 }}>
                {post.summary}
              </Paragraph>
              
              <div style={{ marginTop: 'auto' }}>
                <div style={{ marginBottom: 12 }}>
                  {post.tags.map(tag => (
                    <Tag color="blue" key={tag}>{tag}</Tag>
                  ))}
                </div>
                <Divider style={{ margin: '12px 0' }} />
                <Space split={<Divider type="vertical" />} style={{ color: 'gray', fontSize: 12 }}>
                  <span><CalendarOutlined /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>
                  <span><UserOutlined /> {post.author}</span>
                  <span><EyeOutlined /> {post.views}</span>
                </Space>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      {filteredPosts.length === 0 && (
        <div style={{ textAlign: 'center', padding: '50px 0', color: 'gray' }}>
          <Text>Không tìm thấy bài viết nào.</Text>
        </div>
      )}

      {filteredPosts.length > 0 && (
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <Pagination
            current={currentPage}
            pageSize={pageSize}
            total={filteredPosts.length}
            onChange={(page) => setCurrentPage(page)}
            showSizeChanger={false}
          />
        </div>
      )}
    </div>
  );
};

export default Home;
