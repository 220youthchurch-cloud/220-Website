import React from 'react'
import PageHeader from '../components/common/PageHeader'
import JoyOfGiving from '../components/give/JoyOfGiving'
import WhyWeGive from '../components/give/WhyWeGive'
import WaysToGive from '../components/give/WaysToGive'

const Give = () => {
  return (
    <>
      <PageHeader
        title='Give'
        description='Thank you for your generosity in supporting 220, the youth and young adults ministry of Gospel Light Eritrean Baptist Church.'
      />
      <JoyOfGiving />
      <WhyWeGive />
      <WaysToGive />
    </>
  )
}

export default Give