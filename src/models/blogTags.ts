import { useState, useEffect } from 'react';

export interface BlogTag {
  id: string;
  name: string;
}

export default () => {
  const [tags, setTags] = useState<BlogTag[]>([]);
  const [visible, setVisible] = useState<boolean>(false);
  const [isEdit, setIsEdit] = useState<boolean>(false);
  const [row, setRow] = useState<BlogTag | undefined>();

  useEffect(() => {
    const dataLocal = localStorage.getItem('blogTags');
    if (dataLocal) {
      setTags(JSON.parse(dataLocal));
    } else {
      const mockData: BlogTag[] = [
        { id: '1', name: 'React' },
        { id: '2', name: 'UmiJS' },
        { id: '3', name: 'JavaScript' },
      ];
      setTags(mockData);
      localStorage.setItem('blogTags', JSON.stringify(mockData));
    }
  }, []);

  const addTag = (tag: BlogTag) => {
    const newTags = [tag, ...tags];
    setTags(newTags);
    localStorage.setItem('blogTags', JSON.stringify(newTags));
  };

  const updateTag = (id: string, updatedTag: BlogTag) => {
    const newTags = tags.map(t => t.id === id ? updatedTag : t);
    setTags(newTags);
    localStorage.setItem('blogTags', JSON.stringify(newTags));
  };

  const deleteTag = (id: string) => {
    const newTags = tags.filter(t => t.id !== id);
    setTags(newTags);
    localStorage.setItem('blogTags', JSON.stringify(newTags));
  };

  return {
    tags,
    setTags,
    addTag,
    updateTag,
    deleteTag,
    visible,
    setVisible,
    isEdit,
    setIsEdit,
    row,
    setRow,
  };
};
