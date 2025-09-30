"use client";
import React, { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader, Button, Input, Textarea, Avatar, Chip } from '@nextui-org/react';
import { User, Mail, Phone, MapPin, Globe, Github, Linkedin, Camera, Save, Eye } from 'react-icons/lucide';
import { useTranslation } from 'react-i18next';
import { httpPost, httpGet } from '@/lib/api';
import { UserInfo } from '@/types';

interface ProfileEditProps {
  userProfile: UserInfo;
  setUserProfile: (profile: UserInfo) => void;
  onSave: () => void;
}

interface ProfileData {
  full_name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  summary: string;
  avatar_url: string;
  github_url: string;
  linkedin_url: string;
  website_url: string;
}

export default function ProfileEdit({ userProfile, setUserProfile, onSave }: ProfileEditProps) {
  const { t } = useTranslation();
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [profileData, setProfileData] = useState<ProfileData>({
    full_name: '',
    title: '',
    location: '',
    email: '',
    phone: '',
    summary: '',
    avatar_url: '',
    github_url: '',
    linkedin_url: '',
    website_url: ''
  });

  // 初始化数据
  useEffect(() => {
    if (userProfile) {
      setProfileData({
        full_name: userProfile.full_name || '',
        title: userProfile.title || '',
        location: userProfile.location || '',
        email: userProfile.email || '',
        phone: userProfile.phone || '',
        summary: userProfile.summary || '',
        avatar_url: userProfile.avatar_url || '',
        github_url: userProfile.github_url || '',
        linkedin_url: userProfile.linkedin_url || '',
        website_url: userProfile.website_url || ''
      });
    }
  }, [userProfile]);

  // 处理输入变化
  const handleInputChange = (field: keyof ProfileData, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // 保存个人资料
  const handleSave = async () => {
    setIsSaving(true);
    try {
      const response = await httpPost('/api/user/profile', {
        ...profileData,
        user_id: userProfile.id
      });

      if (response.success) {
        // 更新本地状态
        const updatedProfile = {
          ...userProfile,
          ...profileData
        };
        setUserProfile(updatedProfile);
        setIsEditing(false);
        onSave();
        
        // 显示成功提示
        if (window.enqueueSnackbar) {
          window.enqueueSnackbar(t('profile.saveSuccess'), { variant: 'success' });
        }
      } else {
        throw new Error(response.message || '保存失败');
      }
    } catch (error) {
      console.error('保存个人资料失败:', error);
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar(t('profile.saveError'), { variant: 'error' });
      }
    } finally {
      setIsSaving(false);
    }
  };

  // 取消编辑
  const handleCancel = () => {
    setProfileData({
      full_name: userProfile.full_name || '',
      title: userProfile.title || '',
      location: userProfile.location || '',
      email: userProfile.email || '',
      phone: userProfile.phone || '',
      summary: userProfile.summary || '',
      avatar_url: userProfile.avatar_url || '',
      github_url: userProfile.github_url || '',
      linkedin_url: userProfile.linkedin_url || '',
      website_url: userProfile.website_url || ''
    });
    setIsEditing(false);
  };

  // 头像上传
  const handleAvatarUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar(t('profile.invalidFileType'), { variant: 'error' });
      }
      return;
    }

    // 验证文件大小 (5MB)
    if (file.size > 5 * 1024 * 1024) {
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar(t('profile.fileTooLarge'), { variant: 'error' });
      }
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', 'avatar');

      const response = await httpPost('/api/file/upload', formData);
      
      if (response.success) {
        handleInputChange('avatar_url', response.data.url);
        if (window.enqueueSnackbar) {
          window.enqueueSnackbar(t('profile.avatarUploadSuccess'), { variant: 'success' });
        }
      } else {
        throw new Error(response.message || '上传失败');
      }
    } catch (error) {
      console.error('头像上传失败:', error);
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar(t('profile.avatarUploadError'), { variant: 'error' });
      }
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col gap-2">
        <div className="flex items-center justify-between w-full">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <User className="w-5 h-5" />
            {t('profile.personalInfo')}
          </h3>
          <div className="flex gap-2">
            {!isEditing ? (
              <Button
                color="primary"
                startContent={<Eye className="w-4 h-4" />}
                onPress={() => setIsEditing(true)}
              >
                {t('profile.edit')}
              </Button>
            ) : (
              <>
                <Button
                  color="success"
                  startContent={<Save className="w-4 h-4" />}
                  onPress={handleSave}
                  isLoading={isSaving}
                  disabled={isSaving}
                >
                  {t('profile.save')}
                </Button>
                <Button
                  color="default"
                  variant="light"
                  onPress={handleCancel}
                  disabled={isSaving}
                >
                  {t('profile.cancel')}
                </Button>
              </>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardBody className="space-y-6">
        {/* 头像区域 */}
        <div className="flex flex-col items-center space-y-4">
          <div className="relative">
            <Avatar
              src={profileData.avatar_url}
              name={profileData.full_name}
              className="w-24 h-24 text-large"
              isBordered
              color="primary"
            />
            {isEditing && (
              <label className="absolute bottom-0 right-0 bg-primary text-white rounded-full p-2 cursor-pointer hover:bg-primary-600 transition-colors">
                <Camera className="w-4 h-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
            )}
          </div>
          {isEditing && (
            <p className="text-sm text-gray-500 text-center">
              {t('profile.avatarUploadTip')}
            </p>
          )}
        </div>

        {/* 基本信息 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label={t('profile.fullName')}
            placeholder={t('profile.fullNamePlaceholder')}
            value={profileData.full_name}
            onChange={(e) => handleInputChange('full_name', e.target.value)}
            isDisabled={!isEditing}
            startContent={<User className="w-4 h-4 text-gray-400" />}
          />
          
          <Input
            label={t('profile.title')}
            placeholder={t('profile.titlePlaceholder')}
            value={profileData.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            isDisabled={!isEditing}
            startContent={<User className="w-4 h-4 text-gray-400" />}
          />
          
          <Input
            label={t('profile.email')}
            placeholder={t('profile.emailPlaceholder')}
            value={profileData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            isDisabled={!isEditing}
            startContent={<Mail className="w-4 h-4 text-gray-400" />}
            type="email"
          />
          
          <Input
            label={t('profile.phone')}
            placeholder={t('profile.phonePlaceholder')}
            value={profileData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            isDisabled={!isEditing}
            startContent={<Phone className="w-4 h-4 text-gray-400" />}
          />
          
          <Input
            label={t('profile.location')}
            placeholder={t('profile.locationPlaceholder')}
            value={profileData.location}
            onChange={(e) => handleInputChange('location', e.target.value)}
            isDisabled={!isEditing}
            startContent={<MapPin className="w-4 h-4 text-gray-400" />}
          />
        </div>

        {/* 个人简介 */}
        <Textarea
          label={t('profile.summary')}
          placeholder={t('profile.summaryPlaceholder')}
          value={profileData.summary}
          onChange={(e) => handleInputChange('summary', e.target.value)}
          isDisabled={!isEditing}
          minRows={4}
          maxRows={6}
        />

        {/* 社交媒体链接 */}
        <div className="space-y-4">
          <h4 className="text-lg font-medium">{t('profile.socialLinks')}</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Input
              label="GitHub"
              placeholder="https://github.com/username"
              value={profileData.github_url}
              onChange={(e) => handleInputChange('github_url', e.target.value)}
              isDisabled={!isEditing}
              startContent={<Github className="w-4 h-4 text-gray-400" />}
            />
            
            <Input
              label="LinkedIn"
              placeholder="https://linkedin.com/in/username"
              value={profileData.linkedin_url}
              onChange={(e) => handleInputChange('linkedin_url', e.target.value)}
              isDisabled={!isEditing}
              startContent={<Linkedin className="w-4 h-4 text-gray-400" />}
            />
            
            <Input
              label={t('profile.website')}
              placeholder="https://your-website.com"
              value={profileData.website_url}
              onChange={(e) => handleInputChange('website_url', e.target.value)}
              isDisabled={!isEditing}
              startContent={<Globe className="w-4 h-4 text-gray-400" />}
            />
          </div>
        </div>

        {/* 预览区域 */}
        {isEditing && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-lg font-medium mb-4">{t('profile.preview')}</h4>
            <div className="flex items-center space-x-4">
              <Avatar
                src={profileData.avatar_url}
                name={profileData.full_name}
                className="w-16 h-16"
                isBordered
                color="primary"
              />
              <div>
                <h3 className="text-xl font-semibold">{profileData.full_name || t('profile.fullNamePlaceholder')}</h3>
                <p className="text-gray-600">{profileData.title || t('profile.titlePlaceholder')}</p>
                <p className="text-sm text-gray-500">{profileData.location || t('profile.locationPlaceholder')}</p>
              </div>
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
}


