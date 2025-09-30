"use client";
import React, { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader, Button, Input, Select, SelectItem, Chip, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Slider } from '@nextui-org/react';
import { Plus, Trash2, Edit, Save, X, Palette } from 'react-icons/lucide';
import { useTranslation } from 'react-i18next';
import { httpPost, httpGet, httpDelete } from '@/lib/api';
import { UserInfo } from '@/types';

interface SkillsEditProps {
  userProfile: UserInfo;
  setUserProfile: (profile: UserInfo) => void;
  onSave: () => void;
}

interface Skill {
  id?: number;
  name: string;
  category: string;
  proficiency_level: number;
  description: string;
  color: string;
  sort_order: number;
}

const SKILL_CATEGORIES = [
  { key: 'frontend', label: '前端开发' },
  { key: 'backend', label: '后端开发' },
  { key: 'database', label: '数据库' },
  { key: 'devops', label: 'DevOps' },
  { key: 'mobile', label: '移动开发' },
  { key: 'design', label: '设计' },
  { key: 'tools', label: '工具' },
  { key: 'other', label: '其他' }
];

const SKILL_COLORS = [
  { name: '蓝色', value: '#3B82F6' },
  { name: '绿色', value: '#10B981' },
  { name: '紫色', value: '#8B5CF6' },
  { name: '红色', value: '#EF4444' },
  { name: '橙色', value: '#F59E0B' },
  { name: '粉色', value: '#EC4899' },
  { name: '青色', value: '#06B6D4' },
  { name: '灰色', value: '#6B7280' }
];

export default function SkillsEdit({ userProfile, setUserProfile, onSave }: SkillsEditProps) {
  const { t } = useTranslation();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [newSkill, setNewSkill] = useState<Omit<Skill, 'id'>>({
    name: '',
    category: 'frontend',
    proficiency_level: 3,
    description: '',
    color: '#3B82F6',
    sort_order: 0
  });

  // 初始化技能数据
  useEffect(() => {
    if (userProfile?.skills) {
      try {
        const skillsData = typeof userProfile.skills === 'string' 
          ? JSON.parse(userProfile.skills) 
          : userProfile.skills;
        setSkills(Array.isArray(skillsData) ? skillsData : []);
      } catch (error) {
        console.error('解析技能数据失败:', error);
        setSkills([]);
      }
    }
  }, [userProfile]);

  // 打开添加技能模态框
  const handleAddSkill = () => {
    setNewSkill({
      name: '',
      category: 'frontend',
      proficiency_level: 3,
      description: '',
      color: '#3B82F6',
      sort_order: skills.length
    });
    setEditingSkill(null);
    setIsModalOpen(true);
  };

  // 打开编辑技能模态框
  const handleEditSkill = (skill: Skill) => {
    setEditingSkill(skill);
    setNewSkill({
      name: skill.name,
      category: skill.category,
      proficiency_level: skill.proficiency_level,
      description: skill.description,
      color: skill.color,
      sort_order: skill.sort_order
    });
    setIsModalOpen(true);
  };

  // 保存技能
  const handleSaveSkill = async () => {
    if (!newSkill.name.trim()) {
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('请输入技能名称', { variant: 'error' });
      }
      return;
    }

    setIsSaving(true);
    try {
      const skillData = {
        ...newSkill,
        user_id: userProfile.id,
        sort_order: editingSkill ? editingSkill.sort_order : skills.length
      };

      const response = await httpPost('/api/user/skills', skillData);
      
      if (response.success) {
        const updatedSkills = editingSkill 
          ? skills.map(skill => skill.id === editingSkill.id ? { ...skill, ...newSkill } : skill)
          : [...skills, { ...newSkill, id: response.data.id }];
        
        setSkills(updatedSkills);
        setIsModalOpen(false);
        
        // 更新用户资料
        const updatedProfile = {
          ...userProfile,
          skills: JSON.stringify(updatedSkills)
        };
        setUserProfile(updatedProfile);
        onSave();
        
        if (window.enqueueSnackbar) {
          window.enqueueSnackbar(editingSkill ? '技能更新成功' : '技能添加成功', { variant: 'success' });
        }
      } else {
        throw new Error(response.message || '保存失败');
      }
    } catch (error) {
      console.error('保存技能失败:', error);
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('保存技能失败', { variant: 'error' });
      }
    } finally {
      setIsSaving(false);
    }
  };

  // 删除技能
  const handleDeleteSkill = async (skillId: number) => {
    if (!confirm('确定要删除这个技能吗？')) return;

    try {
      const response = await httpDelete(`/api/user/skills/${skillId}`);
      
      if (response.success) {
        const updatedSkills = skills.filter(skill => skill.id !== skillId);
        setSkills(updatedSkills);
        
        // 更新用户资料
        const updatedProfile = {
          ...userProfile,
          skills: JSON.stringify(updatedSkills)
        };
        setUserProfile(updatedProfile);
        onSave();
        
        if (window.enqueueSnackbar) {
          window.enqueueSnackbar('技能删除成功', { variant: 'success' });
        }
      } else {
        throw new Error(response.message || '删除失败');
      }
    } catch (error) {
      console.error('删除技能失败:', error);
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('删除技能失败', { variant: 'error' });
      }
    }
  };

  // 获取熟练程度标签
  const getProficiencyLabel = (level: number) => {
    const labels = ['初学者', '了解', '熟悉', '熟练', '专家'];
    return labels[level - 1] || '未知';
  };

  // 按分类分组技能
  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col gap-2">
        <div className="flex items-center justify-between w-full">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Palette className="w-5 h-5" />
            技能管理
          </h3>
          <Button
            color="primary"
            startContent={<Plus className="w-4 h-4" />}
            onPress={handleAddSkill}
          >
            添加技能
          </Button>
        </div>
      </CardHeader>
      
      <CardBody className="space-y-6">
        {skills.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Palette className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>还没有添加任何技能</p>
            <p className="text-sm">点击"添加技能"开始创建你的技能标签</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
              <div key={category}>
                <h4 className="text-lg font-medium mb-3 text-gray-700">
                  {SKILL_CATEGORIES.find(cat => cat.key === category)?.label || category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <div key={skill.id} className="relative group">
                      <Chip
                        color="primary"
                        variant="flat"
                        className="cursor-pointer"
                        style={{ backgroundColor: skill.color, color: 'white' }}
                        onPress={() => handleEditSkill(skill)}
                      >
                        <div className="flex items-center gap-2">
                          <span>{skill.name}</span>
                          <span className="text-xs opacity-75">
                            ({getProficiencyLabel(skill.proficiency_level)})
                          </span>
                        </div>
                      </Chip>
                      <Button
                        isIconOnly
                        size="sm"
                        color="danger"
                        variant="flat"
                        className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                        onPress={() => handleDeleteSkill(skill.id!)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 技能编辑模态框 */}
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} size="lg">
          <ModalContent>
            <ModalHeader>
              {editingSkill ? '编辑技能' : '添加技能'}
            </ModalHeader>
            <ModalBody className="space-y-4">
              <Input
                label="技能名称"
                placeholder="例如：React, Python, MySQL"
                value={newSkill.name}
                onChange={(e) => setNewSkill(prev => ({ ...prev, name: e.target.value }))}
                isRequired
              />
              
              <Select
                label="技能分类"
                placeholder="选择技能分类"
                selectedKeys={[newSkill.category]}
                onChange={(e) => setNewSkill(prev => ({ ...prev, category: e.target.value }))}
              >
                {SKILL_CATEGORIES.map((category) => (
                  <SelectItem key={category.key} value={category.key}>
                    {category.label}
                  </SelectItem>
                ))}
              </Select>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  熟练程度: {getProficiencyLabel(newSkill.proficiency_level)}
                </label>
                <Slider
                  value={newSkill.proficiency_level}
                  onChange={(value) => setNewSkill(prev => ({ ...prev, proficiency_level: value as number }))}
                  minValue={1}
                  maxValue={5}
                  step={1}
                  marks={[
                    { value: 1, label: '初学者' },
                    { value: 2, label: '了解' },
                    { value: 3, label: '熟悉' },
                    { value: 4, label: '熟练' },
                    { value: 5, label: '专家' }
                  ]}
                  className="max-w-md"
                />
              </div>
              
              <Input
                label="技能描述"
                placeholder="简要描述这个技能（可选）"
                value={newSkill.description}
                onChange={(e) => setNewSkill(prev => ({ ...prev, description: e.target.value }))}
              />
              
              <div className="space-y-2">
                <label className="text-sm font-medium">技能颜色</label>
                <div className="flex flex-wrap gap-2">
                  {SKILL_COLORS.map((color) => (
                    <button
                      key={color.value}
                      className={`w-8 h-8 rounded-full border-2 ${
                        newSkill.color === color.value ? 'border-gray-800' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color.value }}
                      onClick={() => setNewSkill(prev => ({ ...prev, color: color.value }))}
                      title={color.name}
                    />
                  ))}
                </div>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button
                color="default"
                variant="light"
                onPress={() => setIsModalOpen(false)}
                disabled={isSaving}
              >
                取消
              </Button>
              <Button
                color="primary"
                startContent={<Save className="w-4 h-4" />}
                onPress={handleSaveSkill}
                isLoading={isSaving}
                disabled={isSaving || !newSkill.name.trim()}
              >
                {editingSkill ? '更新' : '添加'}
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </CardBody>
    </Card>
  );
}


