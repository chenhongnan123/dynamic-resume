"use client";
import React, { useState, useEffect } from 'react';
import { Card, CardBody, CardHeader, Button, Input, Textarea, Modal, ModalContent, ModalHeader, ModalBody, ModalFooter, Image, Chip, DatePicker } from '@nextui-org/react';
import { Plus, Trash2, Edit, Save, X, ExternalLink, Github, Calendar, Image as ImageIcon } from 'react-icons/lucide';
import { useTranslation } from 'react-i18next';
import { httpPost, httpGet, httpDelete } from '@/lib/api';
import { UserInfo } from '@/types';

interface ProjectEditProps {
  userProfile: UserInfo;
  setUserProfile: (profile: UserInfo) => void;
  onSave: () => void;
}

interface Project {
  id?: number;
  name: string;
  description: string;
  technologies: string;
  github_url: string;
  live_url: string;
  image_url: string;
  start_date: string;
  end_date: string;
  is_current: boolean;
  sort_order: number;
}

export default function ProjectEdit({ userProfile, setUserProfile, onSave }: ProjectEditProps) {
  const { t } = useTranslation();
  const [projects, setProjects] = useState<Project[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [newProject, setNewProject] = useState<Omit<Project, 'id'>>({
    name: '',
    description: '',
    technologies: '',
    github_url: '',
    live_url: '',
    image_url: '',
    start_date: '',
    end_date: '',
    is_current: false,
    sort_order: 0
  });

  // 初始化项目数据
  useEffect(() => {
    if (userProfile?.projects) {
      try {
        const projectsData = typeof userProfile.projects === 'string' 
          ? JSON.parse(userProfile.projects) 
          : userProfile.projects;
        setProjects(Array.isArray(projectsData) ? projectsData : []);
      } catch (error) {
        console.error('解析项目数据失败:', error);
        setProjects([]);
      }
    }
  }, [userProfile]);

  // 打开添加项目模态框
  const handleAddProject = () => {
    setNewProject({
      name: '',
      description: '',
      technologies: '',
      github_url: '',
      live_url: '',
      image_url: '',
      start_date: '',
      end_date: '',
      is_current: false,
      sort_order: projects.length
    });
    setEditingProject(null);
    setIsModalOpen(true);
  };

  // 打开编辑项目模态框
  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setNewProject({
      name: project.name,
      description: project.description,
      technologies: project.technologies,
      github_url: project.github_url,
      live_url: project.live_url,
      image_url: project.image_url,
      start_date: project.start_date,
      end_date: project.end_date,
      is_current: project.is_current,
      sort_order: project.sort_order
    });
    setIsModalOpen(true);
  };

  // 保存项目
  const handleSaveProject = async () => {
    if (!newProject.name.trim()) {
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('请输入项目名称', { variant: 'error' });
      }
      return;
    }

    setIsSaving(true);
    try {
      const projectData = {
        ...newProject,
        user_id: userProfile.id,
        sort_order: editingProject ? editingProject.sort_order : projects.length
      };

      const response = await httpPost('/api/user/projects', projectData);
      
      if (response.success) {
        const updatedProjects = editingProject 
          ? projects.map(project => project.id === editingProject.id ? { ...project, ...newProject } : project)
          : [...projects, { ...newProject, id: response.data.id }];
        
        setProjects(updatedProjects);
        setIsModalOpen(false);
        
        // 更新用户资料
        const updatedProfile = {
          ...userProfile,
          projects: JSON.stringify(updatedProjects)
        };
        setUserProfile(updatedProfile);
        onSave();
        
        if (window.enqueueSnackbar) {
          window.enqueueSnackbar(editingProject ? '项目更新成功' : '项目添加成功', { variant: 'success' });
        }
      } else {
        throw new Error(response.message || '保存失败');
      }
    } catch (error) {
      console.error('保存项目失败:', error);
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('保存项目失败', { variant: 'error' });
      }
    } finally {
      setIsSaving(false);
    }
  };

  // 删除项目
  const handleDeleteProject = async (projectId: number) => {
    if (!confirm('确定要删除这个项目吗？')) return;

    try {
      const response = await httpDelete(`/api/user/projects/${projectId}`);
      
      if (response.success) {
        const updatedProjects = projects.filter(project => project.id !== projectId);
        setProjects(updatedProjects);
        
        // 更新用户资料
        const updatedProfile = {
          ...userProfile,
          projects: JSON.stringify(updatedProjects)
        };
        setUserProfile(updatedProfile);
        onSave();
        
        if (window.enqueueSnackbar) {
          window.enqueueSnackbar('项目删除成功', { variant: 'success' });
        }
      } else {
        throw new Error(response.message || '删除失败');
      }
    } catch (error) {
      console.error('删除项目失败:', error);
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('删除项目失败', { variant: 'error' });
      }
    }
  };

  // 上传项目图片
  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('请选择图片文件', { variant: 'error' });
      }
      return;
    }

    // 验证文件大小 (10MB)
    if (file.size > 10 * 1024 * 1024) {
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('图片文件过大，请选择小于10MB的图片', { variant: 'error' });
      }
      return;
    }

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', 'project');

      const response = await httpPost('/api/file/upload', formData);
      
      if (response.success) {
        setNewProject(prev => ({ ...prev, image_url: response.data.url }));
        if (window.enqueueSnackbar) {
          window.enqueueSnackbar('图片上传成功', { variant: 'success' });
        }
      } else {
        throw new Error(response.message || '上传失败');
      }
    } catch (error) {
      console.error('图片上传失败:', error);
      if (window.enqueueSnackbar) {
        window.enqueueSnackbar('图片上传失败', { variant: 'error' });
      }
    }
  };

  // 格式化日期
  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN');
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-col gap-2">
        <div className="flex items-center justify-between w-full">
          <h3 className="text-xl font-semibold flex items-center gap-2">
            <Github className="w-5 h-5" />
            项目经验
          </h3>
          <Button
            color="primary"
            startContent={<Plus className="w-4 h-4" />}
            onPress={handleAddProject}
          >
            添加项目
          </Button>
        </div>
      </CardHeader>
      
      <CardBody className="space-y-6">
        {projects.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Github className="w-12 h-12 mx-auto mb-4 text-gray-300" />
            <p>还没有添加任何项目</p>
            <p className="text-sm">点击"添加项目"开始展示你的作品</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project) => (
              <Card key={project.id} className="relative group">
                <CardBody className="p-4">
                  {/* 项目图片 */}
                  {project.image_url && (
                    <div className="mb-4">
                      <Image
                        src={project.image_url}
                        alt={project.name}
                        className="w-full h-32 object-cover rounded-lg"
                        fallbackSrc="/placeholder-project.png"
                      />
                    </div>
                  )}
                  
                  {/* 项目信息 */}
                  <div className="space-y-2">
                    <h4 className="text-lg font-semibold line-clamp-1">{project.name}</h4>
                    <p className="text-sm text-gray-600 line-clamp-2">{project.description}</p>
                    
                    {/* 技术栈 */}
                    {project.technologies && (
                      <div className="flex flex-wrap gap-1">
                        {project.technologies.split(',').map((tech, index) => (
                          <Chip key={index} size="sm" variant="flat" color="primary">
                            {tech.trim()}
                          </Chip>
                        ))}
                      </div>
                    )}
                    
                    {/* 时间范围 */}
                    <div className="flex items-center gap-1 text-xs text-gray-500">
                      <Calendar className="w-3 h-3" />
                      <span>
                        {formatDate(project.start_date)} - {project.is_current ? '进行中' : formatDate(project.end_date)}
                      </span>
                    </div>
                    
                    {/* 链接 */}
                    <div className="flex gap-2">
                      {project.github_url && (
                        <Button
                          size="sm"
                          variant="flat"
                          startContent={<Github className="w-3 h-3" />}
                          as="a"
                          href={project.github_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          GitHub
                        </Button>
                      )}
                      {project.live_url && (
                        <Button
                          size="sm"
                          variant="flat"
                          startContent={<ExternalLink className="w-3 h-3" />}
                          as="a"
                          href={project.live_url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          预览
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  {/* 操作按钮 */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                    <Button
                      isIconOnly
                      size="sm"
                      color="primary"
                      variant="flat"
                      onPress={() => handleEditProject(project)}
                    >
                      <Edit className="w-3 h-3" />
                    </Button>
                    <Button
                      isIconOnly
                      size="sm"
                      color="danger"
                      variant="flat"
                      onPress={() => handleDeleteProject(project.id!)}
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </CardBody>
              </Card>
            ))}
          </div>
        )}

        {/* 项目编辑模态框 */}
        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} size="2xl">
          <ModalContent>
            <ModalHeader>
              {editingProject ? '编辑项目' : '添加项目'}
            </ModalHeader>
            <ModalBody className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="项目名称"
                  placeholder="例如：电商网站"
                  value={newProject.name}
                  onChange={(e) => setNewProject(prev => ({ ...prev, name: e.target.value }))}
                  isRequired
                />
                
                <Input
                  label="技术栈"
                  placeholder="例如：React, Node.js, MongoDB"
                  value={newProject.technologies}
                  onChange={(e) => setNewProject(prev => ({ ...prev, technologies: e.target.value }))}
                />
              </div>
              
              <Textarea
                label="项目描述"
                placeholder="详细描述项目的功能、特点和技术实现"
                value={newProject.description}
                onChange={(e) => setNewProject(prev => ({ ...prev, description: e.target.value }))}
                minRows={3}
                maxRows={5}
              />
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="GitHub链接"
                  placeholder="https://github.com/username/project"
                  value={newProject.github_url}
                  onChange={(e) => setNewProject(prev => ({ ...prev, github_url: e.target.value }))}
                  startContent={<Github className="w-4 h-4 text-gray-400" />}
                />
                
                <Input
                  label="演示链接"
                  placeholder="https://your-project.com"
                  value={newProject.live_url}
                  onChange={(e) => setNewProject(prev => ({ ...prev, live_url: e.target.value }))}
                  startContent={<ExternalLink className="w-4 h-4 text-gray-400" />}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input
                  label="开始时间"
                  type="date"
                  value={newProject.start_date}
                  onChange={(e) => setNewProject(prev => ({ ...prev, start_date: e.target.value }))}
                />
                
                <div className="space-y-2">
                  <Input
                    label="结束时间"
                    type="date"
                    value={newProject.end_date}
                    onChange={(e) => setNewProject(prev => ({ ...prev, end_date: e.target.value }))}
                    isDisabled={newProject.is_current}
                  />
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={newProject.is_current}
                      onChange={(e) => setNewProject(prev => ({ 
                        ...prev, 
                        is_current: e.target.checked,
                        end_date: e.target.checked ? '' : prev.end_date
                      }))}
                    />
                    <span className="text-sm">进行中</span>
                  </label>
                </div>
              </div>
              
              {/* 项目图片上传 */}
              <div className="space-y-2">
                <label className="text-sm font-medium">项目图片</label>
                <div className="flex items-center gap-4">
                  {newProject.image_url ? (
                    <div className="relative">
                      <Image
                        src={newProject.image_url}
                        alt="项目预览"
                        className="w-24 h-24 object-cover rounded-lg"
                      />
                      <Button
                        isIconOnly
                        size="sm"
                        color="danger"
                        variant="flat"
                        className="absolute -top-2 -right-2"
                        onPress={() => setNewProject(prev => ({ ...prev, image_url: '' }))}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  ) : (
                    <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-gray-400" />
                    </div>
                  )}
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="project-image-upload"
                    />
                    <Button
                      as="label"
                      htmlFor="project-image-upload"
                      size="sm"
                      variant="flat"
                      startContent={<ImageIcon className="w-4 h-4" />}
                    >
                      上传图片
                    </Button>
                    <p className="text-xs text-gray-500 mt-1">支持 JPG, PNG, GIF 格式</p>
                  </div>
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
                onPress={handleSaveProject}
                isLoading={isSaving}
                disabled={isSaving || !newProject.name.trim()}
              >
                {editingProject ? '更新' : '添加'}
              </Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </CardBody>
    </Card>
  );
}


