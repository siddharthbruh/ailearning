import React, { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const UploadContainer = styled.div`
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
  background-color: var(--color-background);
`

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
`

const Title = styled(motion.h1)`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  text-align: center;
  margin-bottom: 16px;
`

const Subtitle = styled(motion.p)`
  font-size: 18px;
  color: var(--color-text-secondary);
  text-align: center;
  margin-bottom: 48px;
`

const UploadZone = styled.div`
  border: 2px dashed ${props => props.isDragActive ? 'var(--color-primary)' : 'var(--color-border)'};
  border-radius: var(--radius-lg);
  padding: 80px 40px;
  text-align: center;
  cursor: pointer;
  transition: all var(--transition-normal);
  background-color: ${props => props.isDragActive ? 'rgba(255, 70, 85, 0.05)' : 'var(--color-surface)'};

  &:hover {
    border-color: var(--color-primary);
    background-color: rgba(255, 70, 85, 0.05);
  }
`

const UploadIcon = styled.div`
  font-size: 72px;
  color: var(--color-primary);
  margin-bottom: 24px;
`

const UploadText = styled.div`
  color: var(--color-text-primary);
  font-size: 24px;
  font-weight: var(--font-weight-medium);
  margin-bottom: 12px;
`

const UploadSubtext = styled.div`
  color: var(--color-text-secondary);
  font-size: 16px;
  line-height: 1.6;
  max-width: 400px;
  margin: 0 auto;
`

export const Upload = () => {
  const [uploadedFiles, setUploadedFiles] = useState([])

  const onDrop = useCallback((acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
    }))
    setUploadedFiles(prev => [...prev, ...newFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 10,
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: true
  })

  return (
    <UploadContainer>
      <Container>
        <Title
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Upload Your Screenshots
        </Title>
        <Subtitle
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          Share high-quality screenshots of your Valorant inventory for custom editing
        </Subtitle>

        <UploadZone
          {...getRootProps()}
          isDragActive={isDragActive}
          as={motion.div}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <input {...getInputProps()} />
          <UploadIcon>📸</UploadIcon>
          <UploadText>
            {isDragActive ? 'Drop your files here' : 'Drag & drop your screenshots here'}
          </UploadText>
          <UploadSubtext>
            PNG, JPG, WEBP up to 10MB each. Maximum 10 files.
          </UploadSubtext>
        </UploadZone>

        {uploadedFiles.length > 0 && (
          <div style={{ marginTop: '32px' }}>
            <h3 style={{ color: 'var(--color-text-primary)', marginBottom: '16px' }}>
              Uploaded Files ({uploadedFiles.length})
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {uploadedFiles.map((file) => (
                <div
                  key={file.id}
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px'
                  }}
                >
                  <span style={{ fontSize: '24px', color: 'var(--color-primary)' }}>🖼️</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ color: 'var(--color-text-primary)', fontWeight: 'medium' }}>
                      {file.name}
                    </div>
                    <div style={{ color: 'var(--color-text-muted)', fontSize: '14px' }}>
                      {file.size}
                    </div>
                  </div>
                  <button
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-error)',
                      cursor: 'pointer',
                      padding: '8px'
                    }}
                    onClick={() => {
                      setUploadedFiles(prev => prev.filter(f => f.id !== file.id))
                    }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </Container>
    </UploadContainer>
  )
}