import { Copy, Download, Upload, Trash2, Settings } from 'lucide-react';
import type { ReactNode } from 'react';

export interface QuizQuestion {
  id: number;
  iconName: string;
  iconComponent: ReactNode;
  imageUrl?: string; // 나중에 /images/xxx.png 등으로 교체할 수 있는 경로
  options: string[];
  answer: string;
}

export const quizData: QuizQuestion[] = [
  {
    id: 1,
    iconName: 'Copy',
    iconComponent: <Copy size={120} color="var(--primary-color)" />,
    imageUrl: '', // 예: '/images/copy-icon.png'
    options: ['복사하기', '붙여넣기', '잘라내기', '삭제하기'],
    answer: '복사하기'
  },
  {
    id: 2,
    iconName: 'Download',
    iconComponent: <Download size={120} color="var(--primary-color)" />,
    imageUrl: '',
    options: ['업로드', '다운로드', '새로고침', '공유하기'],
    answer: '다운로드'
  },
  {
    id: 3,
    iconName: 'Upload',
    iconComponent: <Upload size={120} color="var(--primary-color)" />,
    imageUrl: '',
    options: ['업로드', '다운로드', '복사하기', '저장하기'],
    answer: '업로드'
  },
  {
    id: 4,
    iconName: 'Trash2',
    iconComponent: <Trash2 size={120} color="var(--primary-color)" />,
    imageUrl: '',
    options: ['휴지통', '설정', '문서함', '검색하기'],
    answer: '휴지통'
  },
  {
    id: 5,
    iconName: 'Settings',
    iconComponent: <Settings size={120} color="var(--primary-color)" />,
    imageUrl: '',
    options: ['홈으로', '설정', '메일보내기', '뒤로가기'],
    answer: '설정'
  }
];
