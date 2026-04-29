import React from 'react';
import { Typography, Row, Col, Avatar, Space, Tag, Divider, Card } from 'antd';
import { GithubOutlined, LinkedinOutlined, TwitterOutlined, MailOutlined } from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

const About = () => {
  return (
    <div style={{ padding: '24px', maxWidth: '800px', margin: '0 auto' }}>
      <Card bordered={false} style={{ borderRadius: 16, boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
        <Row gutter={[32, 32]} align="middle">
          <Col xs={24} md={8} style={{ textAlign: 'center' }}>
            <Avatar 
              size={200} 
              src="https://gw.alipayobjects.com/zos/antfincdn/XAosXuNZyF/BiazfanxmamNRoxxVxka.png" 
              style={{ border: '4px solid #1890ff' }}
            />
          </Col>
          <Col xs={24} md={16}>
            <Title level={2}>Nguyễn Văn A</Title>
            <Text type="secondary" style={{ fontSize: 18 }}>Fullstack Web Developer</Text>
            <Divider style={{ margin: '16px 0' }} />
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              Xin chào! Mình là một lập trình viên đam mê với việc xây dựng các ứng dụng web hiện đại và hiệu quả. 
              Mình có kinh nghiệm làm việc với hệ sinh thái React, Node.js và luôn cập nhật những công nghệ mới nhất.
              Blog này được tạo ra để chia sẻ kiến thức, kinh nghiệm và hành trình lập trình của mình.
            </Paragraph>
            
            <div style={{ marginTop: 24 }}>
              <Title level={4}>Kỹ năng</Title>
              <Space wrap>
                <Tag color="magenta">React</Tag>
                <Tag color="red">UmiJS</Tag>
                <Tag color="volcano">Ant Design</Tag>
                <Tag color="orange">JavaScript</Tag>
                <Tag color="gold">TypeScript</Tag>
                <Tag color="cyan">Node.js</Tag>
                <Tag color="blue">CSS / HTML</Tag>
              </Space>
            </div>

            <div style={{ marginTop: 32 }}>
              <Title level={4}>Kết nối với mình</Title>
              <Space size="large" style={{ fontSize: 24 }}>
                <a href="https://github.com" target="_blank" rel="noreferrer" style={{ color: '#333' }}><GithubOutlined /></a>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" style={{ color: '#0077b5' }}><LinkedinOutlined /></a>
                <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: '#1da1f2' }}><TwitterOutlined /></a>
                <a href="mailto:example@gmail.com" style={{ color: '#ea4335' }}><MailOutlined /></a>
              </Space>
            </div>
          </Col>
        </Row>
      </Card>
    </div>
  );
};

export default About;
