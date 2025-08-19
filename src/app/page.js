"use client";

import React from "react";
import {
  Typography,
  Divider,
  Space,
  Button,
  Card,
  Avatar,
  Tag,
  Row,
  Col,
} from "antd";
import {
  UserOutlined,
  EditOutlined,
  DeleteOutlined,
  SaveOutlined,
  EyeOutlined,
  GithubOutlined,
} from "@ant-design/icons";

const { Title, Paragraph, Text } = Typography;

export default function Page() {
  return (
    <div className="dashboard">
      {/* Header */}
      <div className="header">
        <Title>📊 Dashboard</Title>
        <Paragraph type="secondary" className="subtitle">
          Manage your profile, perform quick actions, and track your statistics
          all in one place.
        </Paragraph>
        <Text copyable strong>
          username@example.com
        </Text>
      </div>

      {/* Profile Section */}
      <Divider orientation="left">Profile</Divider>
      <Row justify="center">
        <Col xs={24} sm={16} md={12} lg={8}>
          <Card
            title="User Profile"
            extra={<Button type="link">Edit Profile</Button>}
            className="card"
          >
            <Space align="center" size="large">
              <Avatar size={72} icon={<UserOutlined />} />
              <Space direction="vertical">
                <Text strong className="username">
                  John Doe
                </Text>
                <Space>
                  <Tag color="green">Active</Tag>
                  <Tag color="orange">Pending</Tag>
                  <Tag color="blue">Completed</Tag>
                </Space>
              </Space>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Actions Section */}
      <Divider orientation="left">Actions</Divider>
      <Row justify="center">
        <Col xs={24} sm={20} md={16} lg={12}>
          <Card className="card">
            <Paragraph>Perform quick actions using the buttons below:</Paragraph>
            <Space wrap>
              <Button type="primary" icon={<EditOutlined />}>
                Edit
              </Button>
              <Button type="default" icon={<DeleteOutlined />} danger>
                Delete
              </Button>
              <Button type="dashed" icon={<SaveOutlined />} loading>
                Save
              </Button>
              <Button type="ghost" shape="round" icon={<EyeOutlined />}>
                View Profile
              </Button>
              <Button type="primary" block className="submit-btn">
                Submit
              </Button>
              <Button
                icon={<GithubOutlined />}
                href="https://github.com/"
                target="_blank"
              >
                GitHub
              </Button>
            </Space>
          </Card>
        </Col>
      </Row>

      {/* Statistics Section */}
      <Divider orientation="left">Statistics</Divider>
      <Row gutter={[24, 24]} justify="center">
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="stat-card">
            <Title level={4}>Posts</Title>
            <Text strong className="stat-number">
              10
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="stat-card">
            <Title level={4}>Followers</Title>
            <Text strong className="stat-number">
              250
            </Text>
          </Card>
        </Col>
        <Col xs={24} sm={12} md={8} lg={6}>
          <Card className="stat-card">
            <Title level={4}>Following</Title>
            <Text strong className="stat-number">
              180
            </Text>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
