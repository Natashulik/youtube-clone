import React from 'react';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from "react-redux";
import { LoadingOutlined } from '@ant-design/icons';
import { Spin } from 'antd';
import { fetchViewsCount } from '../helpers/fetchViewsCount';
import { setVideoViews } from '../redux/inputSlice';
import { formatViews } from '../helpers/formatViews';

const ViewsCount = ({ videoId }) => {
  const dispatch = useDispatch();
  const views = useSelector(state => state.input.videos.find(item => item.id.videoId === videoId)?.views);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;

    const fetchData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const result = await fetchViewsCount(videoId);
        if (!isCancelled) {
          dispatch(setVideoViews({ videoId, views: result }));
        }
      } catch (requestError) {
        if (!isCancelled) {
          console.error('Failed to load video views', requestError);
          setError(requestError);
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isCancelled = true;
    };
  }, [videoId, dispatch]);

  return <div>
    {isLoading ? <Spin indicator={(<LoadingOutlined style={{ fontSize: 24, }} spin />)} />
      : error
        ? <p className='view_count' title={error.message}>Не удалось загрузить просмотры</p>
        : views == null
          ? <p className='view_count'>Просмотры недоступны</p>
          : <p className='view_count'>{formatViews(views)}</p>}
  </div>
};

export default ViewsCount;


 
