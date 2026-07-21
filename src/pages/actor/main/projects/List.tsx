import { Box, Chip, Stack, Typography, useTheme } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
// eslint-disable-next-line import/extensions
import 'swiper/css';

import { ExpandedCircularProgress } from '@/shared/ui/components/circular-progress/ExpandedCircularProgress';

import { useErrorEffect } from '@/shared/lib/errors';

import { API_URLS } from '@/shared/api/main';

import { ACTOR_ROUTES } from '@/shared/constants';

import { getTopProjects, IProject, ITopProject } from '@/entities/projects';

import styles from './styles.module.css';

/**
 * Список топовых проектов
 */
export const ProjectsList = () => {
  const { palette } = useTheme();

  const {
    data: topProjects,
    error: projectsError,
    isLoading
  } = useQuery({
    queryKey: [API_URLS.projects.top],
    queryFn: getTopProjects
  });

  useErrorEffect(projectsError);

  /**
   * Получить URL обложки проекта
   * @param project - Объект проекта
   * @returns URL обложки проекта
   */
  const getProjectCover = (project: IProject | ITopProject): string => {
    // Обработка типа ITopProject
    if ('cover_cropped_url' in project) {
      return project.cover_cropped_url;
    }
    // Обработка типа IProject
    return project.cover_url || '';
  };

  if (!isLoading && topProjects && topProjects.projects.length < 6) return null;

  return (
    <Stack gap={6} width='100%' mb={7}>
      <Typography px={6} variant='h5' color={palette.primary.contrastText}>
        Проекты
      </Typography>

      <Box height={300} width='100%' display='flex'>
        {isLoading ? (
          <ExpandedCircularProgress />
        ) : (
          <Swiper
            modules={[Autoplay]}
            spaceBetween={-20}
            slidesPerView={2}
            slidesOffsetBefore={50}
            initialSlide={1}
            speed={1000}
            className={styles.swiperComponent}
            autoplay={{ delay: 3000 }}
            allowTouchMove={false}
            loop
            breakpoints={{
              1500: {
                slidesPerView: 4,
                slidesOffsetBefore: 300
              },
              1450: {
                slidesPerView: 3.7,
                slidesOffsetBefore: 300
              },
              1380: {
                slidesPerView: 3.5,
                slidesOffsetBefore: 300
              },
              1300: {
                slidesPerView: 3.3,
                slidesOffsetBefore: 300
              },
              1200: {
                slidesPerView: 3,
                slidesOffsetBefore: 300
              },
              1130: {
                slidesPerView: 2.8,
                slidesOffsetBefore: 200
              },
              1060: {
                slidesPerView: 2.6,
                slidesOffsetBefore: 200
              },
              980: {
                slidesPerView: 2.4,
                slidesOffsetBefore: 100
              },
              800: {
                slidesPerView: 2.2,
                slidesOffsetBefore: 100
              }
            }}
          >
            {topProjects?.projects.map(project => (
              <SwiperSlide key={project.id}>
                <Link
                  to={ACTOR_ROUTES.events.projects.show(project.id)}
                  style={{ textDecoration: 'none' }}
                >
                  <Box position='relative'>
                    <Chip
                      label={project.project_category_name}
                      size='small'
                      sx={{
                        position: 'absolute',
                        top: 10,
                        left: 10,
                        zIndex: 1,
                        backgroundColor: palette.primary.light,
                        color: palette.primary.contrastText
                      }}
                    />
                    <Box
                      component='img'
                      width={420}
                      height={300}
                      src={getProjectCover(project)}
                      borderRadius={5}
                    />
                  </Box>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </Box>
    </Stack>
  );
};
