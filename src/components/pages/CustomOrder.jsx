import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { motion } from 'framer-motion'
import styled from 'styled-components'
import { useDropzone } from 'react-dropzone'

const CustomOrderContainer = styled.div`
  min-height: calc(100vh - 70px);
  padding: 40px 20px;
  background-color: var(--color-background);
`

const FormContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
`

const FormHeader = styled.div`
  text-align: center;
  margin-bottom: 48px;
`

const FormTitle = styled(motion.h1)`
  font-size: 36px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 16px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`

const FormSubtitle = styled(motion.p)`
  font-size: 18px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  max-width: 600px;
  margin: 0 auto;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`

const FormSection = styled(motion.div)`
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  padding: 32px;
  margin-bottom: 24px;

  @media (max-width: 768px) {
    padding: 24px;
  }
`

const SectionTitle = styled.h2`
  font-size: 24px;
  font-weight: var(--font-weight-bold);
  color: var(--color-text-primary);
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 12px;
`

const SectionIcon = styled.span`
  font-size: 28px;
  color: var(--color-primary);
`

const SectionDescription = styled.p`
  color: var(--color-text-secondary);
  margin-bottom: 24px;
  line-height: 1.5;
`

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 24px;
  margin-bottom: 24px;
`

const FormGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  ${props => props.fullWidth && 'grid-column: 1 / -1;'}
`

const Label = styled.label`
  font-weight: var(--font-weight-medium);
  color: var(--color-text-primary);
  font-size: 14px;

  ${props => props.required && css`
    &::after {
      content: ' *';
      color: var(--color-error);
    }
  `}
`

const Input = styled.input`
  padding: 12px 16px;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: 16px;
  transition: all var(--transition-normal);
  width: 100%;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(255, 70, 85, 0.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &::placeholder {
    color: var(--color-text-muted);
  }
`

const TextArea = styled.textarea`
  padding: 12px 16px;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: 16px;
  transition: all var(--transition-normal);
  width: 100%;
  min-height: 120px;
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(255, 70, 85, 0.1);
  }

  &::placeholder {
    color: var(--color-text-muted);
  }
`

const Select = styled.select`
  padding: 12px 16px;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  color: var(--color-text-primary);
  font-size: 16px;
  transition: all var(--transition-normal);
  width: 100%;
  cursor: pointer;

  &:focus {
    outline: none;
    border-color: var(--color-primary);
    box-shadow: 0 0 0 3px rgba(255, 70, 85, 0.1);
  }

  option {
    background-color: var(--color-surface);
    color: var(--color-text-primary);
  }
`

const UploadZone = styled.div`
  border: 2px dashed ${props => props.isDragActive ? 'var(--color-primary)' : 'var(--color-border)'};
  border-radius: var(--radius-lg);
  padding: 48px 24px;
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
  font-size: 48px;
  color: var(--color-primary);
  margin-bottom: 16px;
`

const UploadText = styled.div`
  color: var(--color-text-primary);
  font-size: 18px;
  font-weight: var(--font-weight-medium);
  margin-bottom: 8px;
`

const UploadSubtext = styled.div`
  color: var(--color-text-secondary);
  font-size: 14px;
  line-height: 1.5;
`

const FileList = styled.div`
  margin-top: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`

const FileItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background-color: var(--color-background);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
`

const FileInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--color-text-primary);
`

const FileIcon = styled.span`
  font-size: 20px;
  color: var(--color-primary);
`

const FileName = styled.span`
  font-weight: var(--font-weight-medium);
`

const FileSize = styled.span`
  color: var(--color-text-muted);
  font-size: 14px;
`

const RemoveButton = styled.button`
  background: none;
  border: none;
  color: var(--color-error);
  cursor: pointer;
  padding: 4px 8px;
  border-radius: var(--radius-sm);
  transition: background-color var(--transition-normal);

  &:hover {
    background-color: rgba(244, 67, 54, 0.1);
  }
`

const CheckboxGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
`

const CheckboxItem = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: var(--radius-md);
  transition: background-color var(--transition-normal);

  &:hover {
    background-color: var(--color-surface-elevated);
  }
`

const Checkbox = styled.input`
  width: 18px;
  height: 18px;
  accent-color: var(--color-primary);
`

const RangeSlider = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`

const RangeInput = styled.input`
  flex: 1;
  height: 6px;
  background: var(--color-border);
  border-radius: 3px;
  outline: none;
  -webkit-appearance: none;

  &::-webkit-slider-thumb {
    -webkit-appearance: none;
    appearance: none;
    width: 20px;
    height: 20px;
    background: var(--color-primary);
    cursor: pointer;
    border-radius: 50%;
    border: 2px solid var(--color-text-primary);
  }

  &::-moz-range-thumb {
    width: 20px;
    height: 20px;
    background: var(--color-primary);
    cursor: pointer;
    border-radius: 50%;
    border: 2px solid var(--color-text-primary);
  }
`

const RangeValue = styled.div`
  min-width: 80px;
  text-align: center;
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
`

const FormActions = styled.div`
  display: flex;
  gap: 16px;
  justify-content: flex-end;
  margin-top: 32px;
  padding-top: 32px;
  border-top: 1px solid var(--color-border);

  @media (max-width: 640px) {
    flex-direction: column;
  }
`

const ErrorMessage = styled.div`
  color: var(--color-error);
  font-size: 14px;
  margin-top: 4px;
`

const SuccessMessage = styled.div`
  background-color: rgba(76, 175, 80, 0.1);
  border: 1px solid var(--color-success);
  color: var(--color-success);
  padding: 16px;
  border-radius: var(--radius-md);
  margin-bottom: 24px;
  display: flex;
  align-items: center;
  gap: 12px;
`

export const CustomOrder = () => {
  const [uploadedFiles, setUploadedFiles] = useState([])
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue
  } = useForm()

  const budgetValue = watch('budget', 50)

  const onDrop = (acceptedFiles) => {
    const newFiles = acceptedFiles.map(file => ({
      file,
      id: Math.random().toString(36).substr(2, 9),
      name: file.name,
      size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
    }))
    setUploadedFiles(prev => [...prev, ...newFiles])
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp']
    },
    maxFiles: 10,
    maxSize: 10 * 1024 * 1024, // 10MB
    multiple: true
  })

  const removeFile = (fileId) => {
    setUploadedFiles(prev => prev.filter(file => file.id !== fileId))
  }

  const onSubmit = async (data) => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000))

      console.log('Form submitted:', { ...data, files: uploadedFiles })
      setSubmitSuccess(true)

      // Reset form after successful submission
      setTimeout(() => {
        setSubmitSuccess(false)
        setUploadedFiles([])
      }, 5000)
    } catch (error) {
      console.error('Submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  }

  if (submitSuccess) {
    return (
      <CustomOrderContainer>
        <FormContainer>
          <SuccessMessage>
            <span style={{ fontSize: '24px' }}>✅</span>
            <div>
              <strong>Order Submitted Successfully!</strong>
              <div style={{ fontSize: '14px', marginTop: '4px' }}>
                We'll review your requirements and get back to you within 24 hours with a detailed quote.
              </div>
            </div>
          </SuccessMessage>
        </FormContainer>
      </CustomOrderContainer>
    )
  }

  return (
    <CustomOrderContainer>
      <FormContainer>
        <FormHeader>
          <FormTitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Custom Order Request
          </FormTitle>
          <FormSubtitle
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            Tell us about your vision and we'll create a stunning showcase tailored to your needs
          </FormSubtitle>
        </FormHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <FormSection variants={itemVariants}>
              <SectionTitle>
                <SectionIcon>📋</SectionIcon>
                Basic Information
              </SectionTitle>
              <SectionDescription>
                Let us know how to contact you and your timeline requirements
              </SectionDescription>

              <FormGrid>
                <FormGroup>
                  <Label required>Your Name</Label>
                  <Input
                    type="text"
                    placeholder="John Doe"
                    {...register('name', { required: 'Name is required' })}
                  />
                  {errors.name && <ErrorMessage>{errors.name.message}</ErrorMessage>}
                </FormGroup>

                <FormGroup>
                  <Label required>Email Address</Label>
                  <Input
                    type="email"
                    placeholder="john@example.com"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /\S+@\S+\.\S+/,
                        message: 'Please enter a valid email'
                      }
                    })}
                  />
                  {errors.email && <ErrorMessage>{errors.email.message}</ErrorMessage>}
                </FormGroup>

                <FormGroup>
                  <Label>Discord Username (Optional)</Label>
                  <Input
                    type="text"
                    placeholder="john#1234"
                    {...register('discord')}
                  />
                </FormGroup>

                <FormGroup>
                  <Label required>Project Timeline</Label>
                  <Select {...register('timeline', { required: 'Timeline is required' })}>
                    <option value="">Select timeline</option>
                    <option value="rush">Rush (24 hours) - +$25</option>
                    <option value="standard">Standard (3-5 days)</option>
                    <option value="flexible">Flexible (1-2 weeks) - 10% off</option>
                  </Select>
                  {errors.timeline && <ErrorMessage>{errors.timeline.message}</ErrorMessage>}
                </FormGroup>
              </FormGrid>

              <FormGroup fullWidth>
                <Label>Budget Range</Label>
                <RangeSlider>
                  <RangeInput
                    type="range"
                    min="25"
                    max="500"
                    step="25"
                    {...register('budget')}
                  />
                  <RangeValue>${budgetValue}</RangeValue>
                </RangeSlider>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px' }}>
                  <small style={{ color: 'var(--color-text-muted)' }}>Basic ($25)</small>
                  <small style={{ color: 'var(--color-text-muted)' }}>Premium ($500+)</small>
                </div>
              </FormGroup>
            </FormSection>

            <FormSection variants={itemVariants}>
              <SectionTitle>
                <SectionIcon>📸</SectionIcon>
                Inventory Screenshots
              </SectionTitle>
              <SectionDescription>
                Upload screenshots of your inventory. Please ensure they're clear, high-quality, and show all items you want featured.
              </SectionDescription>

              <UploadZone {...getRootProps()} isDragActive={isDragActive}>
                <input {...getInputProps()} />
                <UploadIcon>📁</UploadIcon>
                <UploadText>
                  {isDragActive ? 'Drop your files here' : 'Drag & drop your screenshots here'}
                </UploadText>
                <UploadSubtext>
                  PNG, JPG, WEBP up to 10MB each. Maximum 10 files.
                </UploadSubtext>
              </UploadZone>

              {uploadedFiles.length > 0 && (
                <FileList>
                  {uploadedFiles.map((file) => (
                    <FileItem key={file.id}>
                      <FileInfo>
                        <FileIcon>🖼️</FileIcon>
                        <FileName>{file.name}</FileName>
                        <FileSize>({file.size})</FileSize>
                      </FileInfo>
                      <RemoveButton type="button" onClick={() => removeFile(file.id)}>
                        Remove
                      </RemoveButton>
                    </FileItem>
                  ))}
                </FileList>
              )}

              <FormGroup fullWidth style={{ marginTop: '24px' }}>
                <Label>Number of Items to Showcase</Label>
                <Input
                  type="number"
                  min="1"
                  max="100"
                  placeholder="e.g., 25"
                  {...register('itemCount', {
                    required: 'Please specify the number of items',
                    min: { value: 1, message: 'Minimum 1 item required' }
                  })}
                />
                {errors.itemCount && <ErrorMessage>{errors.itemCount.message}</ErrorMessage>}
              </FormGroup>

              <FormGroup fullWidth>
                <Label>Specific Items to Highlight</Label>
                <TextArea
                  placeholder="List any rare skins, knives, or specific items you want to feature prominently..."
                  {...register('highlightItems')}
                />
              </FormGroup>
            </FormSection>

            <FormSection variants={itemVariants}>
              <SectionTitle>
                <SectionIcon>🎨</SectionIcon>
                Design Preferences
              </SectionTitle>
              <SectionDescription>
                Tell us about your preferred style and visual elements
              </SectionDescription>

              <FormGrid>
                <FormGroup>
                  <Label>Preferred Agent/Theme</Label>
                  <Select {...register('theme')}>
                    <option value="">No preference</option>
                    <option value="jett">Jett</option>
                    <option value="reyna">Reyna</option>
                    <option value="viper">Viper</option>
                    <option value="phoenix">Phoenix</option>
                    <option value="chamber">Chamber</option>
                    <option value="neon">Neon</option>
                    <option value="killjoy">Killjoy</option>
                    <option value="sova">Sova</option>
                    <option value="sage">Sage</option>
                    <option value="cypher">Cypher</option>
                    <option value="brimstone">Brimstone</option>
                    <option value="omen">Omen</option>
                    <option value="breach">Breach</option>
                    <option value="raze">Raze</option>
                    <option value="skye">Skye</option>
                    <option value="astra">Astra</option>
                    <option value="kay/o">KAY/O</option>
                    <option value="harbor">Harbor</option>
                    <option value="deadlock">Deadlock</option>
                    <option value="minimal">Minimal/Professional</option>
                    <option value="colorful">Colorful/Vibrant</option>
                    <option value="dark">Dark/Gothic</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>Color Scheme</Label>
                  <Select {...register('colorScheme')}>
                    <option value="">Match theme</option>
                    <option value="red">Red/Valorant</option>
                    <option value="blue">Blue</option>
                    <option value="green">Green</option>
                    <option value="purple">Purple</option>
                    <option value="orange">Orange</option>
                    <option value="pink">Pink</option>
                    <option value="monochrome">Black & White</option>
                    <option value="rainbow">Rainbow/Multicolor</option>
                  </Select>
                </FormGroup>
              </FormGrid>

              <FormGroup fullWidth>
                <Label>Style Examples</Label>
                <TextArea
                  placeholder="Link to examples or describe the style you're looking for..."
                  {...register('styleExamples')}
                />
              </FormGroup>

              <FormGroup fullWidth>
                <Label>Include Username/Text?</Label>
                <TextArea
                  placeholder="What username or text would you like included in the showcase?"
                  {...register('customText')}
                />
              </FormGroup>

              <FormGroup fullWidth>
                <Label>Special Effects Requested</Label>
                <CheckboxGroup>
                  <CheckboxItem>
                    <Checkbox type="checkbox" {...register('effects.animated')} />
                    Animated Effects
                  </CheckboxItem>
                  <CheckboxItem>
                    <Checkbox type="checkbox" {...register('effects.glowing')} />
                    Glowing Elements
                  </CheckboxItem>
                    <CheckboxItem>
                    <Checkbox type="checkbox" {...register('effects.particles')} />
                    Particle Effects
                  </CheckboxItem>
                  <CheckboxItem>
                    <Checkbox type="checkbox" {...register('effects.transitions')} />
                    Smooth Transitions
                  </CheckboxItem>
                  <CheckboxItem>
                    <Checkbox type="checkbox" {...register('effects.3d')} />
                    3D Elements
                  </CheckboxItem>
                  <CheckboxItem>
                    <Checkbox type="checkbox" {...register('effects.minimal')} />
                    Minimal/No Effects
                  </CheckboxItem>
                </CheckboxGroup>
              </FormGroup>
            </FormSection>

            <FormSection variants={itemVariants}>
              <SectionTitle>
                <SectionIcon>⚙️</SectionIcon>
                Delivery Requirements
              </SectionTitle>
              <SectionDescription>
                Specify your delivery preferences and requirements
              </SectionDescription>

              <FormGrid>
                <FormGroup>
                  <Label>File Format</Label>
                  <Select {...register('fileFormat')} defaultValue="png">
                    <option value="png">PNG (High Quality)</option>
                    <option value="jpg">JPG (Smaller Size)</option>
                    <option value="webp">WebP (Modern Format)</option>
                    <option value="all">All Formats</option>
                  </Select>
                </FormGroup>

                <FormGroup>
                  <Label>Resolution</Label>
                  <Select {...register('resolution')} defaultValue="1920x1080">
                    <option value="1920x1080">1920x1080 (Full HD)</option>
                    <option value="2560x1440">2560x1440 (2K)</option>
                    <option value="3840x2160">3840x2160 (4K)</option>
                    <option value="custom">Custom Resolution</option>
                  </Select>
                </FormGroup>
              </FormGrid>

              <FormGroup fullWidth>
                <Label>Additional Notes</Label>
                <TextArea
                  placeholder="Any other requirements, questions, or special requests..."
                  {...register('additionalNotes')}
                />
              </FormGroup>

              <FormGroup fullWidth>
                <CheckboxItem>
                  <Checkbox type="checkbox" required />
                  I understand this is a custom service request and will receive a detailed quote within 24 hours
                </CheckboxItem>
              </FormGroup>
            </FormSection>

            <FormActions>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => window.history.back()}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isSubmitting}
                style={{ minWidth: '150px' }}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Request'}
              </button>
            </FormActions>
          </motion.div>
        </form>
      </FormContainer>
    </CustomOrderContainer>
  )
}