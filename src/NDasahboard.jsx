import React from 'react'
import { useParams } from 'react-router-dom';

const NDasahboard = () => {

    const { userId } = useParams();
  return (
    <div>NDasahboard

        {userId}
    </div>
  )
}

export default NDasahboard