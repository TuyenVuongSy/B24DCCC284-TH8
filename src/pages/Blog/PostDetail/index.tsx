import React, { useEffect } from 'react';
import { useModel, useParams, history } from 'umi';
import { Typography, Tag, Space, Divider, Button, Row, Col, Card } from 'antd';
import { ArrowLeftOutlined, CalendarOutlined, UserOutlined, EyeOutlined } from '@ant-design/icons';
import ReactMarkdown from 'react-markdown';

const { Title, Paragraph, Text } = Typography;

const PostDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { posts, increaseView } = useModel('blogPosts');

  const post = posts.find((p) => p.id === id);

  useEffect(() => {
    if (id) {
      // Tăng view mỗi khi component được mount
      increaseView(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!post) {
    return (
      <div style={{ padding: 50, textAlign: 'center' }}>
        <Title level={3}>Bài viết không tồn tại</Title>
        <Button icon={<ArrowLeftOutlined />} onClick={() => history.push('/home')}>
          Quay lại trang chủ
        </Button>
      </div>
    );
  }

  // Bài viết liên quan (cùng thẻ, trừ bài hiện tại)
  const relatedPosts = posts
    .filter((p) => p.id !== post.id && p.status === 'Published' && p.tags.some(t => post.tags.includes(t)))
    .slice(0, 3);

  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto', backgroundColor: '#fff', borderRadius: 12 }}>
      <Button type="link" icon={<ArrowLeftOutlined />} onClick={() => history.push('/home')} style={{ paddingLeft: 0, marginBottom: 16 }}>
        Quay lại danh sách
      </Button>

      <img src={post.thumbnail} alt={post.title} style={{ width: '100%', height: 400, objectFit: 'cover', borderRadius: 12, marginBottom: 24 }} />

      <Title level={1}>{post.title}</Title>
      
      <Space split={<Divider type="vertical" />} style={{ color: 'gray', marginBottom: 24 }}>
        <span><CalendarOutlined /> {new Date(post.createdAt).toLocaleDateString('vi-VN')}</span>
        <span><UserOutlined /> {post.author}</span>
        <span><EyeOutlined /> {post.views} lượt xem</span>
      </Space>

      <div style={{ marginBottom: 24 }}>
        {post.tags.map(tag => (
          <Tag color="blue" key={tag}>{tag}</Tag>
        ))}
      </div>

      <Typography>
        <Paragraph type="secondary" style={{ fontSize: 16, fontStyle: 'italic', borderLeft: '4px solid #1890ff', paddingLeft: 12 }}>
          {post.summary}
        </Paragraph>
      </Typography>

      <Divider />

      <div className="markdown-body" style={{ fontSize: 16, lineHeight: 1.8 }}>
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>

      {relatedPosts.length > 0 && (
        <>
          <Divider />
          <Title level={3}>Bài viết liên quan</Title>
          <Row gutter={[16, 16]}>
            {relatedPosts.map(related => (
              <Col xs={24} sm={8} key={related.id}>
                <Card
                  hoverable
                  cover={<img alt={related.title} src={related.thumbnail} style={{ height: 120, objectFit: 'cover' }} />}
                  onClick={() => history.push(`/post/${related.id}`)}
                  bodyStyle={{ padding: 12 }}
                >
                  <Card.Meta 
                    title={<span style={{ fontSize: 14 }}>{related.title}</span>} 
                    description={<span style={{ fontSize: 12 }}><EyeOutlined /> {related.views} views</span>}
                  />
                </Card>
              </Col>
            ))}
          </Row>
        </>
      )}
    </div>
  );
};

export default PostDetail;
