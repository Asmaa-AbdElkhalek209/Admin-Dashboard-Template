# توثيق المكتبات المستخدمة

## المكتبات الأساسية

### إطار العمل الرئيسي
- **next**: `14.0.4` - Next.js 14 مع App Router
  ```typescript
  // مثال: إنشاء صفحة جديدة
  // app/dashboard/page.tsx
  export default function Dashboard() {
    return <h1>لوحة التحكم</h1>
  }
  ```

- **react**: `^18` - مكتبة واجهة المستخدم
  ```typescript
  // مثال: مكون React بسيط
  import { useState } from 'react'
  
  const Counter = () => {
    const [count, setCount] = useState(0)
    return (
      <div>
        <p>العدد: {count}</p>
        <button onClick={() => setCount(count + 1)}>زيادة</button>
      </div>
    )
  }
  ```

- **react-dom**: `^18` - DOM renderer للـ React
  ```typescript
  // مثال: رندر المكون في DOM
  import { createRoot } from 'react-dom/client'
  
  const container = document.getElementById('root')
  const root = createRoot(container!)
  root.render(<App />)
  ```

## النماذج والتحقق من البيانات

- **react-hook-form**: `^7.48.2` - إدارة النماذج بسهولة مع تحسين الأداء
  ```typescript
  // مثال: نموذج تسجيل دخول
  import { useForm } from 'react-hook-form'
  
  const LoginForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm()
    
    const onSubmit = (data) => {
      console.log(data) // { email: "user@example.com", password: "123456" }
    }
    
    return (
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("email", { required: true })} placeholder="البريد الإلكتروني" />
        {errors.email && <span>البريد الإلكتروني مطلوب</span>}
        
        <input {...register("password", { required: true })} type="password" placeholder="كلمة المرور" />
        {errors.password && <span>كلمة المرور مطلوبة</span>}
        
        <button type="submit">تسجيل الدخول</button>
      </form>
    )
  }
  ```

- **@hookform/resolvers**: `^3.3.2` - ربط Zod مع React Hook Form
  ```typescript
  // مثال: ربط Zod مع React Hook Form
  import { useForm } from 'react-hook-form'
  import { zodResolver } from '@hookform/resolvers/zod'
  import { z } from 'zod'
  
  const userSchema = z.object({
    name: z.string().min(2, "الاسم يجب أن يكون أكثر من حرفين"),
    email: z.string().email("بريد إلكتروني غير صحيح"),
    age: z.number().min(18, "يجب أن تكون أكبر من 18 سنة")
  })
  
  const UserForm = () => {
    const { register, handleSubmit, formState: { errors } } = useForm({
      resolver: zodResolver(userSchema)
    })
    
    const onSubmit = (data) => {
      console.log(data) // البيانات المحققة
    }
    
    return (
      <form onSubmit={handleSubmit(onSubmit)}>
        <input {...register("name")} />
        {errors.name && <span>{errors.name.message}</span>}
        
        <input {...register("email")} />
        {errors.email && <span>{errors.email.message}</span>}
        
        <button type="submit">إرسال</button>
      </form>
    )
  }
  ```

- **zod**: `^3.22.4` - إنشاء مخططات التحقق من البيانات
  ```typescript
  // مثال: مخطط التحقق من البيانات
  import { z } from 'zod'
  
  const postSchema = z.object({
    title: z.string().min(1, "العنوان مطلوب").max(100, "العنوان طويل جداً"),
    content: z.string().min(10, "المحتوى قصير جداً"),
    published: z.boolean().default(false),
    tags: z.array(z.string()).optional()
  })
  
  // التحقق من البيانات
  const result = postSchema.safeParse({
    title: "مقال جديد",
    content: "هذا محتوى المقال",
    published: true,
    tags: ["تقنية", "برمجة"]
  })
  
  if (result.success) {
    console.log(result.data) // البيانات صحيحة
  } else {
    console.log(result.error.issues) // أخطاء التحقق
  }
  ```

## التصميم والواجهة

- **lucide-react**: `^0.294.0` - مكتبة أيقونات حديثة وخفيفة
  ```typescript
  // مثال: استخدام الأيقونات
  import { User, Settings, LogOut, Search } from 'lucide-react'
  
  const Header = () => {
    return (
      <header className="flex items-center justify-between p-4">
        <div className="flex items-center space-x-4">
          <Search className="h-5 w-5 text-gray-500" />
          <input placeholder="البحث..." />
        </div>
        
        <div className="flex items-center space-x-2">
          <User className="h-5 w-5" />
          <Settings className="h-5 w-5" />
          <LogOut className="h-5 w-5" />
        </div>
      </header>
    )
  }
  ```

- **clsx**: `^2.0.0` - دمج classes بسهولة
  ```typescript
  // مثال: دمج classes
  import clsx from 'clsx'
  
  const Button = ({ variant, size, className, children, ...props }) => {
    return (
      <button
        className={clsx(
          'px-4 py-2 rounded-md font-medium transition-colors',
          {
            'bg-blue-500 text-white hover:bg-blue-600': variant === 'primary',
            'bg-gray-200 text-gray-900 hover:bg-gray-300': variant === 'secondary',
            'px-2 py-1 text-sm': size === 'sm',
            'px-6 py-3 text-lg': size === 'lg'
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
  ```

- **tailwind-merge**: `^2.0.0` - دمج Tailwind classes مع تجنب التضارب
  ```typescript
  // مثال: دمج Tailwind classes
  import { twMerge } from 'tailwind-merge'
  
  const Button = ({ className, ...props }) => {
    return (
      <button
        className={twMerge(
          'px-4 py-2 bg-blue-500 text-white rounded-md',
          'hover:bg-blue-600 focus:ring-2 focus:ring-blue-500',
          className // يمكن أن تحتوي على 'bg-red-500' لتجاوز اللون الأزرق
        )}
        {...props}
      />
    )
  }
  
  // الاستخدام
  <Button className="bg-red-500 hover:bg-red-600" />
  // النتيجة: 'px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 focus:ring-2 focus:ring-blue-500'
  ```

- **class-variance-authority**: `^0.7.0` - إنشاء variants للمكونات
  ```typescript
  // مثال: إنشاء variants للمكونات
  import { cva, type VariantProps } from 'class-variance-authority'
  
  const buttonVariants = cva(
    'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors',
    {
      variants: {
        variant: {
          default: 'bg-primary text-primary-foreground hover:bg-primary/90',
          destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
          outline: 'border border-input bg-background hover:bg-accent hover:text-accent-foreground',
          secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/80',
          ghost: 'hover:bg-accent hover:text-accent-foreground',
          link: 'text-primary underline-offset-4 hover:underline'
        },
        size: {
          default: 'h-10 px-4 py-2',
          sm: 'h-9 rounded-md px-3',
          lg: 'h-11 rounded-md px-8',
          icon: 'h-10 w-10'
        }
      },
      defaultVariants: {
        variant: 'default',
        size: 'default'
      }
    }
  )
  
  interface ButtonProps extends VariantProps<typeof buttonVariants> {
    children: React.ReactNode
  }
  
  const Button = ({ variant, size, children, ...props }: ButtonProps) => {
    return (
      <button className={buttonVariants({ variant, size })} {...props}>
        {children}
      </button>
    )
  }
  ```

## الإشعارات

- **react-hot-toast**: `^2.4.1` - إشعارات جميلة وسهلة الاستخدام
  ```typescript
  // مثال: استخدام الإشعارات
  import toast, { Toaster } from 'react-hot-toast'
  
  const App = () => {
    const handleSuccess = () => {
      toast.success('تم الحفظ بنجاح!')
    }
    
    const handleError = () => {
      toast.error('حدث خطأ في الحفظ')
    }
    
    const handleLoading = () => {
      toast.loading('جاري الحفظ...')
    }
    
    return (
      <div>
        <button onClick={handleSuccess}>نجح</button>
        <button onClick={handleError}>خطأ</button>
        <button onClick={handleLoading}>تحميل</button>
        <Toaster position="top-right" />
      </div>
    )
  }
  ```

## التعامل مع التواريخ

- **date-fns**: `^2.30.0` - التعامل مع التواريخ بسهولة مع دعم العربية
  ```typescript
  // مثال: التعامل مع التواريخ
  import { format, parseISO, addDays, differenceInDays, formatDistanceToNow } from 'date-fns'
  import { ar } from 'date-fns/locale'
  
  const DateExamples = () => {
    const now = new Date()
    const futureDate = addDays(now, 7)
    const pastDate = parseISO('2024-01-01')
    
    return (
      <div>
        <p>التاريخ الحالي: {format(now, 'yyyy-MM-dd', { locale: ar })}</p>
        <p>تاريخ مستقبلي: {format(futureDate, 'yyyy-MM-dd', { locale: ar })}</p>
        <p>الفرق بالأيام: {differenceInDays(now, pastDate)} يوم</p>
        <p>منذ: {formatDistanceToNow(pastDate, { addSuffix: true, locale: ar })}</p>
      </div>
    )
  }
  ```

## محرر النصوص

- **react-quill**: `^2.0.0` - محرر نصوص غني مع دعم التنسيق المتقدم
  ```typescript
  // مثال: محرر النصوص
  import ReactQuill from 'react-quill'
  import 'react-quill/dist/quill.snow.css'
  
  const TextEditor = () => {
    const [content, setContent] = useState('')
    
    const modules = {
      toolbar: [
        [{ 'header': [1, 2, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ 'list': 'ordered'}, { 'list': 'bullet' }],
        ['link', 'image'],
        ['clean']
      ]
    }
    
    const formats = [
      'header', 'bold', 'italic', 'underline', 'strike',
      'list', 'bullet', 'link', 'image'
    ]
    
    return (
      <ReactQuill
        theme="snow"
        value={content}
        onChange={setContent}
        modules={modules}
        formats={formats}
        placeholder="اكتب محتوى المقال هنا..."
      />
    )
  }
  ```

- **quill**: `^1.3.7` - المحرك الأساسي لمحرر النصوص
  ```typescript
  // مثال: استخدام Quill مباشرة
  import Quill from 'quill'
  import 'quill/dist/quill.snow.css'
  
  useEffect(() => {
    const quill = new Quill('#editor', {
      theme: 'snow',
      modules: {
        toolbar: [
          ['bold', 'italic'],
          ['link', 'image'],
          [{ 'list': 'ordered'}, { 'list': 'bullet' }]
        ]
      }
    })
    
    quill.on('text-change', () => {
      console.log(quill.getContents())
    })
  }, [])
  ```

## اتصال API وإدارة البيانات

- **axios**: `^1.6.2` - إرسال طلبات HTTP مع دعم interceptors
  ```typescript
  // مثال: إعداد Axios
  import axios from 'axios'
  
  const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
    }
  })
  
  // إضافة token للمصادقة
  api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })
  
  // استخدام API
  const fetchPosts = async () => {
    try {
      const response = await api.get('/posts')
      return response.data
    } catch (error) {
      console.error('خطأ في جلب المقالات:', error)
    }
  }
  
  const createPost = async (postData) => {
    try {
      const response = await api.post('/posts', postData)
      return response.data
    } catch (error) {
      console.error('خطأ في إنشاء المقال:', error)
    }
  }
  ```

- **swr**: `^2.2.4` - إدارة البيانات مع caching وإعادة التحقق التلقائي
  ```typescript
  // مثال: استخدام SWR
  import useSWR from 'swr'
  import { api } from '@/lib/api'
  
  // دالة fetcher
  const fetcher = (url) => api.get(url).then(res => res.data)
  
  // استخدام SWR لجلب البيانات
  const PostsList = () => {
    const { data, error, isLoading, mutate } = useSWR('/posts', fetcher, {
      refreshInterval: 30000, // تحديث كل 30 ثانية
      revalidateOnFocus: true, // تحديث عند التركيز على الصفحة
      revalidateOnReconnect: true, // تحديث عند إعادة الاتصال
    })
    
    if (isLoading) return <div>جاري التحميل...</div>
    if (error) return <div>حدث خطأ في جلب البيانات</div>
    
    return (
      <div>
        {data?.map(post => (
          <div key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.excerpt}</p>
          </div>
        ))}
        <button onClick={() => mutate()}>تحديث البيانات</button>
      </div>
    )
  }
  ```

## معالجة البيانات والأدوات المساعدة

- **uuid**: `^9.0.1` - توليد معرفات فريدة للعناصر المؤقتة
  ```typescript
  // مثال: توليد معرفات فريدة
  import { v4 as uuidv4 } from 'uuid'
  
  const TodoList = () => {
    const [todos, setTodos] = useState([])
    
    const addTodo = (text) => {
      const newTodo = {
        id: uuidv4(),
        text,
        completed: false,
        createdAt: new Date().toISOString()
      }
      setTodos([...todos, newTodo])
    }
    
    return (
      <div>
        {todos.map(todo => (
          <div key={todo.id}>
            <span>{todo.text}</span>
          </div>
        ))}
      </div>
    )
  }
  ```

- **lodash**: `^4.17.21` - أدوات مساعدة للبيانات (debounce, throttle, etc.)
  ```typescript
  // مثال: استخدام Lodash
  import { debounce, throttle, groupBy, uniq, isEmpty, get } from 'lodash'
  
  const DataUtils = () => {
    // تأخير البحث
    const debouncedSearch = debounce((query) => {
      // البحث في API
      console.log('البحث عن:', query)
    }, 300)
    
    // تجميع المقالات حسب الفئة
    const posts = [
      { id: 1, title: 'مقال 1', category: 'تقنية' },
      { id: 2, title: 'مقال 2', category: 'رياضة' },
      { id: 3, title: 'مقال 3', category: 'تقنية' }
    ]
    const postsByCategory = groupBy(posts, 'category')
    // { تقنية: [...], رياضة: [...] }
    
    // إزالة التكرار من التاغات
    const tags = ['تقنية', 'برمجة', 'تقنية', 'رياضة']
    const uniqueTags = uniq(tags)
    // ['تقنية', 'برمجة', 'رياضة']
    
    // التحقق من الفارغ
    const data = { name: 'أحمد' }
    if (!isEmpty(data)) {
      console.log('البيانات ليست فارغة')
    }
    
    // الحصول على قيمة آمنة
    const userName = get(data, 'user.profile.name', 'غير محدد')
  }
  ```

- **dayjs**: `^1.11.10` - مكتبة تواريخ خفيفة (بديل لـ moment.js)
  ```typescript
  // مثال: استخدام Day.js
  import dayjs from 'dayjs'
  import 'dayjs/locale/ar'
  import relativeTime from 'dayjs/plugin/relativeTime'
  
  dayjs.locale('ar')
  dayjs.extend(relativeTime)
  
  const DateDisplay = () => {
    const now = dayjs()
    const pastDate = dayjs('2024-01-01')
    
    return (
      <div>
        <p>التاريخ الحالي: {now.format('YYYY-MM-DD')}</p>
        <p>منذ: {pastDate.fromNow()}</p>
        <p>إلى: {pastDate.toNow()}</p>
        <p>تاريخ مستقبلي: {now.add(7, 'day').format('YYYY-MM-DD')}</p>
      </div>
    )
  }
  ```

- **validator**: `^13.11.0` - التحقق من صحة البيانات (email, URL, phone, etc.)
  ```typescript
  // مثال: التحقق من البيانات
  import validator from 'validator'
  
  const ValidationUtils = () => {
    const validateUser = (userData) => {
      const errors = []
      
      // التحقق من البريد الإلكتروني
      if (!validator.isEmail(userData.email)) {
        errors.push('بريد إلكتروني غير صحيح')
      }
      
      // التحقق من URL
      if (userData.website && !validator.isURL(userData.website)) {
        errors.push('رابط الموقع غير صحيح')
      }
      
      // التحقق من رقم الهاتف
      if (!validator.isMobilePhone(userData.phone, 'ar-SA')) {
        errors.push('رقم الهاتف غير صحيح')
      }
      
      // تنظيف النص من XSS
      const cleanName = validator.escape(userData.name)
      
      return { errors, cleanName }
    }
    
    return null
  }
  ```

- **slugify**: `^1.6.6` - إنشاء URLs صديقة لمحركات البحث مع دعم العربية
  ```typescript
  // مثال: إنشاء slugs
  import slugify from 'slugify'
  
  const PostEditor = () => {
    const [title, setTitle] = useState('')
    const [slug, setSlug] = useState('')
    
    const generateSlug = (title) => {
      return slugify(title, {
        replacement: '-',
        remove: /[*+~.()'"!:@]/g,
        lower: true,
        strict: true,
        locale: 'ar'
      })
    }
    
    const handleTitleChange = (newTitle) => {
      setTitle(newTitle)
      setSlug(generateSlug(newTitle))
    }
    
    return (
      <div>
        <input 
          value={title}
          onChange={(e) => handleTitleChange(e.target.value)}
          placeholder="عنوان المقال"
        />
        <input 
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          placeholder="slug"
        />
        <p>URL: /posts/{slug}</p>
      </div>
    )
  }
  ```

## الأمان

- **dompurify**: `^3.0.5` - تنظيف HTML من XSS attacks
  ```typescript
  // مثال: تنظيف HTML من XSS
  import DOMPurify from 'dompurify'
  
  const SafeHTML = ({ htmlContent }) => {
    const cleanHTML = DOMPurify.sanitize(htmlContent, {
      ALLOWED_TAGS: ['p', 'strong', 'em', 'a', 'ul', 'ol', 'li'],
      ALLOWED_ATTR: ['href', 'target'],
      ALLOW_DATA_ATTR: false
    })
    
    return (
      <div 
        dangerouslySetInnerHTML={{ __html: cleanHTML }}
        className="prose"
      />
    )
  }
  
  // الاستخدام
  const userContent = `
    <p>نص آمن</p>
    <script>alert('xss')</script>
    <img src="x" onerror="alert('xss')">
    <a href="https://example.com">رابط آمن</a>
  `
  
  <SafeHTML htmlContent={userContent} />
  // النتيجة: <p>نص آمن</p><a href="https://example.com">رابط آمن</a>
  ```

- **sanitize-html**: `^2.11.0` - تنظيف HTML مع تحكم أكبر في العناصر المسموحة
  ```typescript
  // مثال: تنظيف HTML مع تحكم دقيق
  import sanitizeHtml from 'sanitize-html'
  
  const HTMLSanitizer = () => {
    const sanitizeContent = (html) => {
      return sanitizeHtml(html, {
        allowedTags: ['p', 'br', 'strong', 'em', 'a', 'ul', 'ol', 'li', 'h1', 'h2', 'h3'],
        allowedAttributes: {
          'a': ['href', 'target', 'rel'],
          'h1': ['class'],
          'h2': ['class'],
          'h3': ['class']
        },
        allowedSchemes: ['http', 'https', 'mailto'],
        transformTags: {
          'a': (tagName, attribs) => {
            return {
              tagName: 'a',
              attribs: {
                ...attribs,
                rel: 'noopener noreferrer',
                target: '_blank'
              }
            }
          }
        }
      })
    }
    
    const userInput = `
      <h1>عنوان المقال</h1>
      <p>هذا محتوى المقال مع <strong>نص عريض</strong></p>
      <script>alert('xss')</script>
      <a href="https://example.com">رابط خارجي</a>
    `
    
    const cleanContent = sanitizeContent(userInput)
    
    return (
      <div dangerouslySetInnerHTML={{ __html: cleanContent }} />
    )
  }
  ```

## أدوات التطوير (devDependencies)

### أنواع TypeScript
- **@types/node**: `^20` - أنواع Node.js للـ TypeScript
- **@types/react**: `^18` - أنواع React للـ TypeScript
- **@types/react-dom**: `^18` - أنواع React DOM للـ TypeScript
- **@types/lodash**: `^4.14.202` - أنواع Lodash للـ TypeScript
- **@types/dompurify**: `^3.0.5` - أنواع DOMPurify للـ TypeScript
- **@types/sanitize-html**: `^2.9.5` - أنواع sanitize-html للـ TypeScript

### أدوات التطوير
- **eslint**: `^8` - فاحص الكود
- **eslint-config-next**: `14.0.4` - إعدادات ESLint لـ Next.js
- **typescript**: `^5` - TypeScript compiler

### Tailwind CSS
- **tailwindcss**: `^3.3.6` - إطار عمل CSS
- **autoprefixer**: `^10.4.16` - إضافة prefixes للـ CSS
- **postcss**: `^8.4.32` - معالج CSS

## ملاحظات مهمة

- جميع المكتبات محدثة لأحدث إصداراتها المستقرة
- تم اختيار المكتبات بناءً على الأداء والأمان وسهولة الاستخدام
- جميع المكتبات تدعم TypeScript
- معظم المكتبات تدعم اللغة العربية
- تم تجنب المكتبات الثقيلة والاختيار على البدائل الخفيفة
