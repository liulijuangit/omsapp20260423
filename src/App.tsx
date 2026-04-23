import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  ClipboardList, 
  Wrench, 
  Calendar, 
  User, 
  Search, 
  ChevronRight, 
  AlertCircle, 
  Clock, 
  CheckCircle2, 
  Pause,
  BarChart3, 
  Settings,
  LayoutGrid,
  MessageSquare,
  ShieldCheck,
  Cpu,
  Database,
  Cloud,
  Menu,
  Lock,
  Mail,
  Phone,
  Shield,
  Eye,
  EyeOff,
  ArrowRight,
  RefreshCw,
  Info,
  Scan,
  LogOut,
  ChevronLeft,
  Smartphone,
  Camera,
  ShieldOff,
  Box,
  Activity,
  Monitor,
  Key,
  Users,
  ClipboardCheck,
  Server,
  BellOff,
  ChevronDown,
  Star,
  X,
  MoreVertical,
  ArrowRightLeft,
  Play,
  MessageSquareText,
  History,
  BookOpen,
  Paperclip,
  Sun,
  Moon,
  MapPin,
  MoreHorizontal,
  AlertTriangle,
  Laptop
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface OperationObject {
  category: string;
  package: string;
  model: string;
  quantity: number;
}

interface WorkOrder {
  id: string;
  ticketNo: string;
  sn: string;
  title: string;
  status: 'pending' | 'unstarted' | 'processing' | 'suspended' | 'completed' | 'confirming';
  priority: 'high' | 'medium' | 'low';
  time: string;
  type: string;
  staff: string;
  creator: string;
  dataCenter: string;
  expectedTime: string;
  deviceCount: number;
  responsiblePerson: string;
  outsourcingRequester: string;
  operationObjects: OperationObject[];
  operationDetails: string;
  remarks: string;
}

interface Alert {
  id: string;
  level: 'critical' | 'warning' | 'info';
  content: string;
  time: string;
}

// --- Inventory Types ---
type InventoryCategory = '服务器' | '服务器配件' | '网络设备' | '网络零件' | '耗材' | '高值耗' | '服务器统计' | '配件统计';

interface InventoryItem {
  id: string;
  sn: string;
  name: string;
  model: string;
  category: InventoryCategory;
  location: string;
  status: '在库' | '已出库' | '维修中' | '报废';
  quantity: number;
  unit: string;
  updateTime: string;
  vendor?: string;
  assetOwner?: string;
  source?: string;
  rackPosition?: string;
}

const INVENTORY_CATEGORIES: { id: InventoryCategory; icon: any; color: string; bg: string }[] = [
  { id: '服务器', icon: Server, color: 'text-blue-600', bg: 'bg-blue-50' },
  { id: '服务器配件', icon: Cpu, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  { id: '网络设备', icon: Cloud, color: 'text-teal-600', bg: 'bg-teal-50' },
  { id: '网络零件', icon: Activity, color: 'text-cyan-600', bg: 'bg-cyan-50' },
  { id: '耗材', icon: Box, color: 'text-amber-600', bg: 'bg-amber-50' },
  { id: '高值耗', icon: Star, color: 'text-rose-600', bg: 'bg-rose-50' },
  { id: '服务器统计', icon: BarChart3, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { id: '配件统计', icon: Database, color: 'text-purple-600', bg: 'bg-purple-50' },
];

const MOCK_INVENTORY: InventoryItem[] = [
  { id: 'INV-001', sn: 'SRV-2024-A001', name: 'Dell PowerEdge R740', model: 'R740xd', category: '服务器', location: '北京二区', status: '在库', quantity: 1, unit: '台', updateTime: '2024-03-28 10:00', vendor: 'Dell', assetOwner: '公有云', source: '采购', rackPosition: 'A03-U12' },
  { id: 'INV-002', sn: 'SRV-2024-A002', name: 'HP ProLiant DL380', model: 'DL380 Gen10', category: '服务器', location: '北京二区', status: '在库', quantity: 1, unit: '台', updateTime: '2024-03-27 14:30', vendor: 'HP', assetOwner: '私有云', source: '采购', rackPosition: 'A05-U08' },
  { id: 'INV-003', sn: 'SRV-2024-A003', name: 'Inspur NF5280M6', model: 'NF5280M6', category: '服务器', location: '上海一区', status: '已出库', quantity: 1, unit: '台', updateTime: '2024-03-26 09:15', vendor: '浪潮', assetOwner: '公有云', source: '调拨', rackPosition: 'B02-U20' },
  { id: 'INV-004', sn: 'SRV-2024-A004', name: 'Lenovo ThinkSystem SR650', model: 'SR650 V2', category: '服务器', location: '香港三区', status: '维修中', quantity: 1, unit: '台', updateTime: '2024-03-25 16:45', vendor: 'Lenovo', assetOwner: '混合云', source: '租赁', rackPosition: 'C01-U15' },
  { id: 'INV-021', sn: 'SRV-2024-A005', name: 'Dell PowerEdge R750', model: 'R750xa', category: '服务器', location: '上海一区', status: '在库', quantity: 1, unit: '台', updateTime: '2024-03-28 11:30', vendor: 'Dell', assetOwner: '公有云', source: '采购', rackPosition: 'B05-U04' },
  { id: 'INV-022', sn: 'SRV-2024-A006', name: 'HP ProLiant DL360', model: 'DL360 Gen10+', category: '服务器', location: '北京二区', status: '在库', quantity: 1, unit: '台', updateTime: '2024-03-27 09:00', vendor: 'HP', assetOwner: '公有云', source: '采购', rackPosition: 'A08-U22' },
  { id: 'INV-023', sn: 'SRV-2024-A007', name: 'Inspur NF5468M6', model: 'NF5468M6', category: '服务器', location: '香港三区', status: '在库', quantity: 1, unit: '台', updateTime: '2024-03-26 16:20', vendor: '浪潮', assetOwner: '私有云', source: '调拨', rackPosition: 'C03-U10' },
  { id: 'INV-024', sn: 'SRV-2024-A008', name: 'Huawei FusionServer 2288H', model: '2288H V6', category: '服务器', location: '北京二区', status: '报废', quantity: 1, unit: '台', updateTime: '2024-03-24 14:00', vendor: '华为', assetOwner: '混合云', source: '采购', rackPosition: 'A10-U01' },
  { id: 'INV-025', sn: 'SRV-2024-A009', name: 'Sugon I620-G30', model: 'I620-G30', category: '服务器', location: '上海一区', status: '在库', quantity: 1, unit: '台', updateTime: '2024-03-28 08:45', vendor: '曙光', assetOwner: '公有云', source: '租赁', rackPosition: 'B08-U16' },
  { id: 'INV-026', sn: 'SRV-2024-A010', name: 'Dell PowerEdge R640', model: 'R640', category: '服务器', location: '香港三区', status: '已出库', quantity: 1, unit: '台', updateTime: '2024-03-25 12:30', vendor: 'Dell', assetOwner: '私有云', source: '采购', rackPosition: 'C05-U18' },
  { id: 'INV-005', sn: 'PRT-2024-B001', name: 'Samsung 32GB DDR4 内存条', model: 'M393A4K40DB3', category: '服务器配件', location: '北京二区', status: '在库', quantity: 20, unit: '条', updateTime: '2024-03-28 08:30', vendor: 'Samsung', assetOwner: '公有云', source: '采购', rackPosition: '' },
  { id: 'INV-006', sn: 'PRT-2024-B002', name: 'Intel Xeon Gold 6248R CPU', model: '6248R', category: '服务器配件', location: '北京二区', status: '在库', quantity: 8, unit: '颗', updateTime: '2024-03-27 11:20', vendor: 'Intel', assetOwner: '公有云', source: '采购', rackPosition: '' },
  { id: 'INV-007', sn: 'PRT-2024-B003', name: 'Samsung PM1733 3.84TB SSD', model: 'PM1733', category: '服务器配件', location: '上海一区', status: '在库', quantity: 15, unit: '块', updateTime: '2024-03-26 15:00', vendor: 'Samsung', assetOwner: '私有云', source: '调拨', rackPosition: '' },
  { id: 'INV-008', sn: 'PRT-2024-B004', name: 'Mellanox ConnectX-6 网卡', model: 'MCX653106A', category: '服务器配件', location: '香港三区', status: '已出库', quantity: 4, unit: '张', updateTime: '2024-03-25 10:30', vendor: 'Mellanox', assetOwner: '混合云', source: '采购', rackPosition: '' },
  { id: 'INV-009', sn: 'NET-2024-C001', name: 'Huawei CE6800 交换机', model: 'CE6881-48S6CQ', category: '网络设备', location: '北京二区', status: '在库', quantity: 1, unit: '台', updateTime: '2024-03-28 09:00', vendor: '华为', assetOwner: '公有云', source: '采购', rackPosition: 'A01-U05' },
  { id: 'INV-010', sn: 'NET-2024-C002', name: 'Cisco Nexus 9300 交换机', model: 'N9K-C9336C', category: '网络设备', location: '上海一区', status: '在库', quantity: 1, unit: '台', updateTime: '2024-03-27 13:45', vendor: 'Cisco', assetOwner: '公有云', source: '采购', rackPosition: 'B01-U03' },
  { id: 'INV-011', sn: 'NET-2024-C003', name: 'Huawei NE40E 路由器', model: 'NE40E-X8', category: '网络设备', location: '北京二区', status: '维修中', quantity: 1, unit: '台', updateTime: '2024-03-26 17:20', vendor: '华为', assetOwner: '私有云', source: '调拨', rackPosition: 'A02-U10' },
  { id: 'INV-012', sn: 'NTP-2024-D001', name: '万兆光模块 SFP+', model: 'SFP-10G-SR', category: '网络零件', location: '北京二区', status: '在库', quantity: 50, unit: '个', updateTime: '2024-03-28 07:30' },
  { id: 'INV-013', sn: 'NTP-2024-D002', name: 'LC-LC 光纤跳线 3m', model: 'OM4-MM', category: '网络零件', location: '上海一区', status: '在库', quantity: 100, unit: '根', updateTime: '2024-03-27 09:10' },
  { id: 'INV-014', sn: 'NTP-2024-D003', name: 'RJ45 超六类网线 2m', model: 'Cat6A-UTP', category: '网络零件', location: '香港三区', status: '在库', quantity: 200, unit: '根', updateTime: '2024-03-26 14:00' },
  { id: 'INV-015', sn: 'CON-2024-E001', name: '标签纸 (热敏)', model: '40x30mm', category: '耗材', location: '北京二区', status: '在库', quantity: 500, unit: '卷', updateTime: '2024-03-28 06:00' },
  { id: 'INV-016', sn: 'CON-2024-E002', name: '扎带 (尼龙)', model: '3.6x200mm', category: '耗材', location: '上海一区', status: '在库', quantity: 2000, unit: '条', updateTime: '2024-03-27 08:30' },
  { id: 'INV-017', sn: 'CON-2024-E003', name: '机柜螺丝套装', model: 'M6标准', category: '耗材', location: '北京二区', status: '在库', quantity: 300, unit: '套', updateTime: '2024-03-26 11:00' },
  { id: 'INV-018', sn: 'HVC-2024-F001', name: 'APC Smart-UPS 3000VA', model: 'SMT3000RMI2UC', category: '高值耗', location: '北京二区', status: '在库', quantity: 3, unit: '台', updateTime: '2024-03-28 10:30' },
  { id: 'INV-019', sn: 'HVC-2024-F002', name: '精密空调滤网', model: 'EC-F800', category: '高值耗', location: '上海一区', status: '已出库', quantity: 6, unit: '件', updateTime: '2024-03-27 15:20' },
  { id: 'INV-020', sn: 'HVC-2024-F003', name: 'PDU 机架电源分配单元', model: 'APC-AP8841', category: '高值耗', location: '香港三区', status: '在库', quantity: 5, unit: '台', updateTime: '2024-03-26 13:00' },
];

// --- Mock Data ---
const USER_INFO = {
  name: "刘丽娟",
  role: "高级运维工程师",
  roleType: "supervisor" as "supervisor" | "staff",
  dataCenters: ["北京二区", "上海一区", "香港三区"]
};

const MOCK_ORDERS: WorkOrder[] = [
  { 
    id: 'WO-20240328-01', 
    ticketNo: '102938', 
    sn: 'SN-882910', 
    title: '北京二区云服务器扩容申请', 
    status: 'processing', 
    priority: 'high', 
    time: '10:24', 
    type: '扩容', 
    staff: '张三', 
    creator: '刘主管', 
    dataCenter: '北京二区',
    expectedTime: '2024-03-29 18:00',
    deviceCount: 5,
    responsiblePerson: '张三',
    outsourcingRequester: '李四',
    operationObjects: [
      { category: '服务器', package: '标准型 S5', model: 'Dell R740', quantity: 3 },
      { category: '交换机', package: '万兆光口', model: 'Huawei CE6800', quantity: 2 }
    ],
    operationDetails: '1. 硬件上架安装\n2. 网络线缆连接\n3. 系统初始化配置',
    remarks: '请务必在下班前完成初步调试'
  },
  { 
    id: 'WO-20240328-02', 
    ticketNo: '293847', 
    sn: 'SN-771234', 
    title: 'RDS 数据库性能调优请求', 
    status: 'pending', 
    priority: 'medium', 
    time: '09:15', 
    type: '调优', 
    staff: '李四', 
    creator: '王经理', 
    dataCenter: '上海一区',
    expectedTime: '2024-03-30 12:00',
    deviceCount: 1,
    responsiblePerson: '李四',
    outsourcingRequester: '陈五',
    operationObjects: [
      { category: '数据库', package: 'MySQL 8.0', model: 'High-IOPS', quantity: 1 }
    ],
    operationDetails: '1. 参数优化\n2. 索引重建\n3. 慢查询分析',
    remarks: '业务高峰期前完成'
  },
  { 
    id: 'WO-20240328-03', 
    ticketNo: '384756', 
    sn: 'SN-665544', 
    title: 'VPC 网络隔离规则变更', 
    status: 'completed', 
    priority: 'low', 
    time: '昨天', 
    type: '网络', 
    staff: '王五', 
    creator: '赵工', 
    dataCenter: '香港三区',
    expectedTime: '2024-03-28 10:00',
    deviceCount: 0,
    responsiblePerson: '王五',
    outsourcingRequester: '无',
    operationObjects: [],
    operationDetails: '1. 防火墙规则更新\n2. 路由表调整',
    remarks: '已验证通过'
  },
  { 
    id: 'WO-20240328-04', 
    ticketNo: '475612', 
    sn: 'SN-554433', 
    title: 'IDC 机房巡检任务', 
    status: 'suspended', 
    priority: 'medium', 
    time: '前天', 
    type: '巡检', 
    staff: '赵六', 
    creator: '孙主管', 
    dataCenter: '北京二区',
    expectedTime: '2024-03-27 17:00',
    deviceCount: 50,
    responsiblePerson: '赵六',
    outsourcingRequester: '无',
    operationObjects: [],
    operationDetails: '1. 环境温度检查\n2. 供电系统检查\n3. 消防设施检查',
    remarks: '部分空调滤网需更换'
  },
  { 
    id: 'WO-20240328-05', 
    ticketNo: '561234', 
    sn: 'SN-443322', 
    title: '服务器硬件故障排查', 
    status: 'unstarted', 
    priority: 'high', 
    time: '14:20', 
    type: '维修', 
    staff: '孙七', 
    creator: '周工', 
    dataCenter: '上海一区',
    expectedTime: '2024-03-29 10:00',
    deviceCount: 1,
    responsiblePerson: '孙七',
    outsourcingRequester: '无',
    operationObjects: [
      { category: '服务器', package: '计算型 C3', model: 'HP DL380', quantity: 1 }
    ],
    operationDetails: '1. 内存报错排查\n2. 硬盘健康度检测',
    remarks: '需备件更换'
  },
  { 
    id: 'WO-20240328-06', 
    ticketNo: '612345', 
    sn: 'SN-332211', 
    title: '新机架上电申请', 
    status: 'pending', 
    priority: 'medium', 
    time: '16:45', 
    type: '上电', 
    staff: '周八', 
    creator: '吴经理', 
    dataCenter: '香港三区',
    expectedTime: '2024-03-31 15:00',
    deviceCount: 2,
    responsiblePerson: '周八',
    outsourcingRequester: '郑九',
    operationObjects: [
      { category: '机架', package: '42U 标准', model: 'APC AR3100', quantity: 2 }
    ],
    operationDetails: '1. PDU 安装\n2. 电源线连接\n3. 负载测试',
    remarks: '注意双路供电平衡'
  },
  { 
    id: 'WO-20240328-07', 
    ticketNo: '723456', 
    sn: 'SN-221100', 
    title: '出口带宽临时扩容', 
    status: 'processing', 
    priority: 'high', 
    time: '11:30', 
    type: '网络', 
    staff: '吴九', 
    creator: '郑主管', 
    dataCenter: '北京二区',
    expectedTime: '2024-03-29 09:00',
    deviceCount: 0,
    responsiblePerson: '吴九',
    outsourcingRequester: '无',
    operationObjects: [],
    operationDetails: '1. 核心路由器限速调整\n2. 运营商链路监控',
    remarks: '活动期间保持监控'
  },
  { 
    id: 'WO-20240328-08', 
    ticketNo: '834567', 
    sn: 'SN-110099', 
    title: '交换机上线', 
    status: 'unstarted', 
    priority: 'high', 
    time: '15:10', 
    type: '网络', 
    staff: '郑十', 
    creator: '冯工', 
    dataCenter: '上海一区',
    expectedTime: '2024-03-29 14:00',
    deviceCount: 4,
    responsiblePerson: '郑十',
    outsourcingRequester: '无',
    operationObjects: [
      { category: '交换机', package: '25G 接入', model: 'Cisco Nexus 9300', quantity: 4 }
    ],
    operationDetails: '1. 堆叠配置\n2. VLAN 划分\n3. 端口安全设置',
    remarks: '需配合业务侧割接'
  },
  { 
    id: 'WO-20240328-09', 
    ticketNo: '945678', 
    sn: 'SN-009988', 
    title: '网络设备上线', 
    status: 'processing', 
    priority: 'high', 
    time: '08:30', 
    type: '网络', 
    staff: '张三', 
    creator: '刘主管', 
    dataCenter: '北京二区',
    expectedTime: '2024-03-29 12:00',
    deviceCount: 2,
    responsiblePerson: '张三',
    outsourcingRequester: '无',
    operationObjects: [
      { category: '路由器', package: '核心级', model: 'Huawei NE40E', quantity: 2 }
    ],
    operationDetails: '1. 设备加电\n2. 基础配置导入\n3. 业务链路测试',
    remarks: '核心节点，需双人操作'
  },
  { 
    id: 'WO-20240328-10', 
    ticketNo: '056789', 
    sn: 'SN-887766', 
    title: '存储阵列扩容验收', 
    status: 'confirming', 
    priority: 'medium', 
    time: '09:50', 
    type: '扩容', 
    staff: '张三', 
    creator: '刘主管', 
    dataCenter: '北京二区',
    expectedTime: '2024-03-30 18:00',
    deviceCount: 3,
    responsiblePerson: '张三',
    outsourcingRequester: '李四',
    operationObjects: [
      { category: '存储', package: '高性能型', model: 'NetApp AFF A400', quantity: 3 }
    ],
    operationDetails: '1. 磁盘组扩容\n2. 数据迁移验证\n3. 性能基线测试',
    remarks: '扩容已完成，等待主管确认'
  },
  { 
    id: 'WO-20240328-11', 
    ticketNo: '067890', 
    sn: 'SN-776655', 
    title: 'UPS电池更换完成确认', 
    status: 'confirming', 
    priority: 'high', 
    time: '13:20', 
    type: '维修', 
    staff: '赵六', 
    creator: '孙主管', 
    dataCenter: '上海一区',
    expectedTime: '2024-03-29 16:00',
    deviceCount: 2,
    responsiblePerson: '赵六',
    outsourcingRequester: '无',
    operationObjects: [
      { category: 'UPS', package: '在线式', model: 'Eaton 9PX', quantity: 2 }
    ],
    operationDetails: '1. 旧电池拆卸\n2. 新电池安装\n3. 放电测试',
    remarks: '电池更换完毕，请确认验收'
  },
];

const MOCK_ALERTS: Alert[] = [
  { id: 'AL-01', level: 'critical', content: '上海一区负载均衡器响应延迟过高 (>500ms)', time: '3分钟前' },
  { id: 'AL-02', level: 'warning', content: '对象存储 KS3 存储桶写入速率接近阈值', time: '12分钟前' },
];

const TOOLS = [
  { icon: Box, name: '机房库存', color: 'text-amber-500', bg: 'bg-amber-50', planned: false },
  { icon: Activity, name: '检测工具', color: 'text-emerald-500', bg: 'bg-emerald-50', planned: false },
  { icon: Cloud, name: '零件上线', color: 'text-purple-500', bg: 'bg-purple-50', planned: false },
  { icon: Key, name: '入室工单', color: 'text-teal-500', bg: 'bg-teal-50', planned: false },
  { icon: Wrench, name: '报修记录', color: 'text-orange-500', bg: 'bg-orange-50', planned: true },
  { icon: ClipboardCheck, name: '线下盘点', color: 'text-cyan-500', bg: 'bg-cyan-50', planned: false },
  { icon: BookOpen, name: '运维报告', color: 'text-indigo-500', bg: 'bg-indigo-50', planned: true },
  { icon: Monitor, name: '展示信息', color: 'text-blue-500', bg: 'bg-blue-50', planned: true },
];

// --- Components ---

const StatusBadge = ({ status }: { status: WorkOrder['status'] }) => {
  const styles = {
    pending: 'bg-amber-50 text-amber-600 border-amber-100',
    unstarted: 'bg-slate-100 text-slate-500 border-slate-200',
    processing: 'bg-blue-50 text-blue-600 border-blue-100',
    suspended: 'bg-rose-50 text-rose-600 border-rose-100',
    completed: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    confirming: 'bg-purple-50 text-purple-600 border-purple-100',
  };
  const labels = { 
    pending: '待分配', 
    unstarted: '未开始', 
    processing: '已开始', 
    suspended: '挂起', 
    completed: '已完成',
    confirming: '待确认' 
  };
  return (
    <span className={`text-[10px] px-1.5 py-0.5 rounded-md border font-medium ${styles[status]}`}>
      {labels[status]}
    </span>
  );
};

const SlideToUnlock = ({ onUnlock, text = "右滑开始操作" }: { onUnlock: () => void, text?: string }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [constraints, setConstraints] = useState({ left: 0, right: 0 });
  const containerRef = React.useRef<HTMLDivElement>(null);
  const handleRef = React.useRef<HTMLDivElement>(null);

  const updateConstraints = React.useCallback(() => {
    if (containerRef.current && handleRef.current) {
      const containerWidth = containerRef.current.offsetWidth;
      const handleWidth = handleRef.current.offsetWidth;
      if (containerWidth > 0) {
        setConstraints({
          left: 0,
          right: containerWidth - handleWidth - 8
        });
      }
    }
  }, []);

  useEffect(() => {
    updateConstraints();
    
    // Use ResizeObserver to handle layout changes
    if (containerRef.current) {
      const observer = new ResizeObserver(updateConstraints);
      observer.observe(containerRef.current);
      return () => observer.disconnect();
    }
  }, [updateConstraints]);

  return (
    <div ref={containerRef} className="relative w-full h-14 bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 shadow-inner p-1">
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[12px] font-bold text-slate-400 animate-pulse select-none">{text}</span>
      </div>
      
      <motion.div
        ref={handleRef}
        drag="x"
        dragConstraints={constraints}
        dragElastic={0.05}
        dragSnapToOrigin={!isUnlocked}
        onDragEnd={(_, info) => {
          if (info.offset.x > constraints.right * 0.7) {
            setIsUnlocked(true);
            onUnlock();
            setTimeout(() => setIsUnlocked(false), 1500);
          }
        }}
        className="absolute left-1 top-1 bottom-1 w-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white shadow-lg cursor-grab active:cursor-grabbing z-10"
      >
        <ChevronRight size={20} />
      </motion.div>
      
      <motion.div 
        className="absolute left-0 top-0 bottom-0 bg-emerald-500/20"
        animate={{ width: isUnlocked ? '100%' : '0%' }}
      />
    </div>
  );
};

const PriorityBadge = ({ priority }: { priority: WorkOrder['priority'] }) => {
  const styles = {
    high: 'text-rose-500',
    medium: 'text-amber-500',
    low: 'text-slate-400',
  };
  return <span className={`text-[11px] font-medium ${styles[priority]}`}>●</span>;
};

// --- Login Page Component ---
const LoginPage = ({ onLogin }: { onLogin: () => void }) => {
  const [loginMethod, setLoginMethod] = useState<'account' | 'sms' | 'email'>('account');
  const [showPassword, setShowPassword] = useState(false);
  const [captcha, setCaptcha] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let result = '';
    for (let i = 0; i < 4; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptcha(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      onLogin();
    }, 1500);
  };

  const tabs = [
    { id: 'account', label: '账号登录' },
    { id: 'sms', label: '短信登录' },
    { id: 'email', label: '邮箱登录' },
  ];

  return (
    <div className="h-full w-full bg-slate-50 flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Subtle Background Decorations */}
      <div className="absolute top-[-5%] right-[-5%] w-72 h-72 bg-emerald-100/50 rounded-full blur-3xl" />
      <div className="absolute bottom-[-5%] left-[-5%] w-80 h-80 bg-slate-200/50 rounded-full blur-3xl" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm z-10"
      >
        {/* Logo Section */}
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-4xl font-display font-bold text-slate-900 tracking-[0.1em]">OMS</h1>
          <p className="text-slate-400 text-[12px] mt-2 uppercase tracking-[0.05em] font-bold">金山云OMS系统，指令到现场，执行有回响</p>
        </div>

        {/* Login Card */}
        <div className="bg-white rounded-[40px] p-8 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] border border-slate-100/50 backdrop-blur-sm">
          {/* Tabs */}
          <div className="flex bg-slate-100/50 p-1.5 rounded-2xl mb-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setLoginMethod(tab.id as any)}
                className={`flex-1 py-2.5 text-[12px] font-display font-bold rounded-xl transition-all duration-300 ${
                  loginMethod === tab.id 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <AnimatePresence mode="wait">
              {loginMethod === 'account' && (
                <motion.div
                  key="account"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="text" 
                      placeholder="用户名 / 手机号" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type={showPassword ? 'text' : 'password'} 
                      placeholder="登录密码" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-12 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 hover:text-slate-500"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                </motion.div>
              )}

              {loginMethod === 'sms' && (
                <motion.div
                  key="sms"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="tel" 
                      placeholder="手机号码" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="text" 
                      placeholder="短信验证码" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-28 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
                      required
                    />
                    <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] font-display font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
                      获取验证码
                    </button>
                  </div>
                </motion.div>
              )}

              {loginMethod === 'email' && (
                <motion.div
                  key="email"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="email" 
                      placeholder="电子邮箱" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
                      required
                    />
                  </div>
                  <div className="relative">
                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                    <input 
                      type="text" 
                      placeholder="邮箱验证码" 
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-28 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
                      required
                    />
                    <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] font-display font-bold text-emerald-600 hover:text-emerald-700 transition-colors">
                      获取验证码
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Common Captcha Field */}
            <div className="flex gap-3">
              <div className="relative flex-1">
                <ShieldCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                  type="text" 
                  placeholder="图形验证码" 
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl py-4 pl-12 pr-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-4 focus:ring-emerald-500/5 outline-none transition-all"
                  required
                />
              </div>
              <div 
                onClick={generateCaptcha}
                className="w-24 bg-slate-50 rounded-2xl flex items-center justify-center cursor-pointer hover:bg-slate-100 transition-all border border-slate-100 group"
              >
                <span className="text-slate-600 font-mono font-bold tracking-widest text-sm select-none italic opacity-70 group-hover:opacity-100">
                  {captcha}
                </span>
                <RefreshCw size={10} className="text-slate-300 ml-2 group-hover:rotate-180 transition-transform duration-500" />
              </div>
            </div>

            {loginMethod === 'account' && (
              <div className="flex items-center justify-between px-1">
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" className="w-3.5 h-3.5 rounded border-slate-200 bg-slate-50 checked:bg-emerald-600 transition-colors" />
                  <span className="text-[11px] text-slate-400 font-medium group-hover:text-slate-600 transition-colors">记住我</span>
                </label>
              </div>
            )}

            <button 
              type="submit" 
              disabled={isLoading}
              className="w-full relative group overflow-hidden rounded-2xl shadow-xl shadow-emerald-500/10"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-500 transition-transform duration-500 group-hover:scale-110" />
              <div className="relative py-4 flex items-center justify-center gap-2 transition-all">
                {isLoading ? (
                  <RefreshCw size={18} className="animate-spin text-white" />
                ) : (
                  <>
                    <span className="text-white font-display font-bold tracking-[0.2em] text-[12px]">立即登录</span>
                    <ArrowRight size={16} className="text-emerald-100 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </div>
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

// --- Floating User Tips Component ---
const FloatingUserTips = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  
  if (isHidden) {
    return (
      <motion.div
        drag
        dragMomentum={false}
        dragConstraints={{ left: 0, right: 350, top: 0, bottom: 750 }}
        initial={{ x: 340, y: 120 }}
        className="absolute z-[100] cursor-pointer"
        onClick={() => setIsHidden(false)}
      >
        <div className="w-6 h-6 bg-emerald-600/80 rounded-full shadow-md flex items-center justify-center border border-white/30 backdrop-blur-sm text-white hover:bg-emerald-600 transition-colors">
          <User size={12} />
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      drag
      dragMomentum={false}
      dragConstraints={{ left: -260, right: 40, top: -700, bottom: 0 }}
      initial={{ x: 20, y: 680 }}
      className="absolute z-[100] cursor-move"
    >
      <div className="relative">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-emerald-600 text-white px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2 border-2 border-white/20 backdrop-blur-sm relative group"
        >
          <User size={14} />
          <span className="text-sm font-bold">{USER_INFO.name}</span>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown size={12} />
          </motion.div>
          
          {/* Quick Hide Button */}
          <div 
            onClick={(e) => {
              e.stopPropagation();
              setIsHidden(true);
            }}
            className="absolute -top-1 -right-1 w-4 h-4 bg-slate-800/80 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity border border-white/20"
          >
            <X size={10} />
          </div>
        </motion.button>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10, x: -160 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: -160 }}
              exit={{ opacity: 0, scale: 0.9, y: 10, x: -160 }}
              className="absolute bottom-full mb-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-emerald-500" />
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
                      <ShieldCheck size={16} />
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-slate-800">{USER_INFO.name}</p>
                      <p className="text-[10px] text-slate-400">{USER_INFO.role}</p>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsHidden(true);
                    }}
                    className="p-1 text-slate-300 hover:text-slate-500"
                  >
                    <EyeOff size={14} />
                  </button>
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1 flex items-center gap-1">
                    <Server size={10} /> 负责机房
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {USER_INFO.dataCenters.map((dc, idx) => (
                      <span key={idx} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded-md text-[10px] font-medium">
                        {dc}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

// --- Home Page Component ---
const HomePage = ({ onLogout }: { onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('home');
  const [userRole, setUserRole] = useState<'supervisor' | 'staff'>(USER_INFO.roleType);
  const [showScanSettings, setShowScanSettings] = useState(false);
  const [scanMode, setScanMode] = useState<'pda' | 'camera'>('pda');
  const [homeView, setHomeView] = useState<'message' | 'duty'>('message');
  const [showMoreDuty, setShowMoreDuty] = useState(false);
  const [selectedDutyTeam, setSelectedDutyTeam] = useState(0);
  const [scheduleView, setScheduleView] = useState<'week' | 'day' | 'month'>('day');
  const [showScheduleMore, setShowScheduleMore] = useState(false);
    const [selectedScheduleDay, setSelectedScheduleDay] = useState<Date | null>(null);
  const [selectedMessage, setSelectedMessage] = useState<{ title: string; content: string; time: string; type: string } | null>(null);
  const [messageCategory, setMessageCategory] = useState<'ticket' | 'system'>('ticket');
  const [messageSearchKeyword, setMessageSearchKeyword] = useState('');
  const [messageTimeFilter, setMessageTimeFilter] = useState<string>('all');
  const [showMessageTimeFilter, setShowMessageTimeFilter] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState({ ticket: true, system: false });
  const [myTools, setMyTools] = useState<typeof TOOLS>([]);
  const [ticketSearch, setTicketSearch] = useState('');
  const [showSearch, setShowSearch] = useState(false); // Toggle search visibility
  const [ticketStage, setTicketStage] = useState(0);
  const [showCompletedOrders, setShowCompletedOrders] = useState(false);
  const [ticketSubStage, setTicketSubStage] = useState<string | null>(null); // Sub-filter for In-progress
  const [orders, setOrders] = useState<WorkOrder[]>(MOCK_ORDERS);
  const [selectedOrder, setSelectedOrder] = useState<WorkOrder | null>(null);
  const [showMoreBasicInfo, setShowMoreBasicInfo] = useState(false);
  const [showActionDrawer, setShowActionDrawer] = useState(false);
  const [orderSlideTip, setOrderSlideTip] = useState<string | null>(null);
  const [showOrderLog, setShowOrderLog] = useState(false);
  const [showDuration, setShowDuration] = useState(false);
  const [showActionModal, setShowActionModal] = useState<{ type: 'start' | 'feedback' | 'transfer' | 'suspend' | 'assign', title: string } | null>(null);
  const [actionDescription, setActionDescription] = useState('');
  const [actionAttachment, setActionAttachment] = useState<File | null>(null);
  const [transferTo, setTransferTo] = useState('');
  const [assignTo, setAssignTo] = useState('');
  const [supervisor, setSupervisor] = useState('');
  const [showInventory, setShowInventory] = useState(false);
  const [showDetectionTools, setShowDetectionTools] = useState(false);
  const [showRoomEntry, setShowRoomEntry] = useState(false);
  const [showNetParts, setShowNetParts] = useState(false);
  const [showOfflineCheck, setShowOfflineCheck] = useState(false);
  const [showCheckInRecords, setShowCheckInRecords] = useState(false);
  const [showLoginDevices, setShowLoginDevices] = useState(false);
  const [checkInDateFilter, setCheckInDateFilter] = useState<string>('all');
  const [showCheckInDatePicker, setShowCheckInDatePicker] = useState(false);
  const [checkInExpandedId, setCheckInExpandedId] = useState<number | null>(null);
  const [roomEntrySearch, setRoomEntrySearch] = useState('');
  const [roomEntryDate, setRoomEntryDate] = useState('');
  const [roomEntryDetailId, setRoomEntryDetailId] = useState<string | null>(null);
  const [roomEntryExpandedId, setRoomEntryExpandedId] = useState<string | null>(null);
  const [detectionToolView, setDetectionToolView] = useState<'menu' | 'switchCheck' | 'deviceCheck' | 'wireCheck' | 'ipQuery'>('menu');
  const [switchCheckProjectId, setSwitchCheckProjectId] = useState('');
  const [deviceCheckType, setDeviceCheckType] = useState('');
  const [deviceCheckInput, setDeviceCheckInput] = useState('');
  const [deviceCheckResult, setDeviceCheckResult] = useState<string | null>(null);
  const [wireCheckInput, setWireCheckInput] = useState('');
  const [wireCheckResult, setWireCheckResult] = useState<string[] | null>(null);
  const [ipCheckInput, setIpCheckInput] = useState('');
  const [ipCheckResult, setIpCheckResult] = useState<string[] | null>(null);
  const [inventoryCategory, setInventoryCategory] = useState<InventoryCategory>('服务器');
  const [inventorySearch, setInventorySearch] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [filterLocation, setFilterLocation] = useState('');
  const [filterVendor, setFilterVendor] = useState('');
  const [filterAssetOwner, setFilterAssetOwner] = useState('');
  const [filterModel, setFilterModel] = useState('');
  const [filterRackPosition, setFilterRackPosition] = useState('');
  const [filterSource, setFilterSource] = useState('');

  const stages = userRole === 'supervisor' 
    ? [
        { name: '待分配', statuses: ['pending'] },
        { name: '进行中', statuses: ['unstarted', 'processing', 'suspended'] },
        { name: '待确认', statuses: ['confirming'] },
        { name: '已完成', statuses: ['completed'] }
      ]
    : [
        { name: '未开始', statuses: ['unstarted'] },
        { name: '进行中', statuses: ['processing', 'suspended'] },
        { name: '已完成', statuses: ['completed'] },
      ];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(ticketSearch.toLowerCase()) || 
      order.ticketNo.toLowerCase().includes(ticketSearch.toLowerCase()) ||
      order.title.toLowerCase().includes(ticketSearch.toLowerCase()) ||
      order.sn.toLowerCase().includes(ticketSearch.toLowerCase()) ||
      order.type.toLowerCase().includes(ticketSearch.toLowerCase());
      
    const currentStage = stages[ticketStage];
    const matchesStage = currentStage.statuses.includes(order.status);
    
    // Sub-stage filtering for "进行中" (usually index 1)
    if (ticketStage === 1 && ticketSubStage) {
      return matchesSearch && order.status === ticketSubStage;
    }
    
    return matchesSearch && matchesStage;
  });

  const handleToolLongPress = (tool: typeof TOOLS[0]) => {
    if (!myTools.find(t => t.name === tool.name)) {
      setMyTools([...myTools, tool]);
    }
  };

  const removeMyTool = (toolName: string) => {
    setMyTools(myTools.filter(t => t.name !== toolName));
  };

  const renderHomeContent = () => (
    <>
      {/* Header */}
      <header className="px-5 py-4 flex items-center justify-between bg-white shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-emerald-50 rounded-lg flex items-center justify-center text-emerald-600">
            <Cloud size={20} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 tracking-tight">OMS</h1>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setShowScanSettings(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-slate-50 text-slate-500 hover:bg-slate-100 transition-colors"
          >
            <RefreshCw size={13} />
            <span className="text-[10px] font-bold">切换旧版本</span>
          </button>
        </div>
      </header>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto px-5 pb-24 space-y-4 pt-2">
        
        {/* My Common Tools Section */}
        {myTools.length > 0 && (
          <section className="space-y-2.5">
            <h3 className="text-[14px] font-bold text-slate-800 flex items-center gap-1.5">
              <Star size={13} className="text-amber-500 fill-amber-500" />
              我的常用工具
            </h3>
            <div className="grid grid-cols-4 gap-2.5">
              {myTools.map((tool, idx) => (
                <motion.button 
                  key={idx} 
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    removeMyTool(tool.name);
                  }}
                  className="flex flex-col items-center justify-center p-2 bg-white rounded-2xl border border-slate-100 shadow-sm gap-1.5 relative group"
                >
                  <div className={`w-8 h-8 ${tool.bg} ${tool.color} rounded-xl flex items-center justify-center`}>
                    {tool.name === '零件上线' ? (
                      <span className="text-[8px] font-bold text-purple-500 leading-tight text-center">网络<br/>零件</span>
                    ) : (
                      <tool.icon size={16} />
                    )}
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 text-center leading-tight">{tool.name}</span>
                  <button 
                    onClick={(e) => { e.stopPropagation(); removeMyTool(tool.name); }}
                    className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm"
                  >
                    <X size={10} />
                  </button>
                </motion.button>
              ))}
            </div>
          </section>
        )}
        
        {/* My Schedule Section */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden">
          <div className="px-3.5 pt-3.5 pb-2">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[14px] font-bold text-slate-800 flex items-center gap-1.5">
                <Calendar size={13} className="text-emerald-500" />
                我的排班
              </h3>
              <div className="flex bg-slate-100/80 p-0.5 rounded-lg gap-0.5">
                {(['日', '周', '月'] as const).map((label) => {
                  const val = label === '日' ? 'day' : label === '周' ? 'week' : 'month';
                  return (
                    <button
                      key={val}
                      onClick={() => setScheduleView(val as any)}
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                        scheduleView === val
                          ? 'bg-white text-emerald-600 shadow-sm'
                          : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="px-3.5 pb-3.5">
            <AnimatePresence mode="wait">
              {scheduleView === 'day' && (
                <motion.div key="day" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>
                  {(() => {
                    const today = new Date();
                    const dayNames = ['周日','周一','周二','周三','周四','周五','周六'];
                    const isNight = today.getDate() % 3 === 0;
                    return (
                      <div className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-2xl border border-slate-100/50">
                        <div className="flex flex-col items-center w-12">
                          <span className="text-[10px] text-slate-400 font-bold">{dayNames[today.getDay()]}</span>
                          <span className="text-lg font-bold text-slate-800">{today.getDate()}</span>
                          <span className="text-[9px] text-slate-400">{today.getMonth()+1}月</span>
                        </div>
                        <div className="w-px h-10 bg-slate-100" />
                        <div className="flex-1 flex items-center gap-2">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isNight ? 'bg-indigo-50 text-indigo-500' : 'bg-amber-50 text-amber-500'}`}>
                            {isNight ? <Moon size={16} /> : <Sun size={16} />}
                          </div>
                          <div className="flex-1">
                            <p className="text-[11px] font-bold text-slate-800">刘丽娟 {isNight ? '夜班' : '白班'}</p>
                            <p className="text-[9px] text-slate-400">{isNight ? '20:00 - 08:00' : '08:00 - 20:00'}</p>
                          </div>
                          <button
                            onClick={() => { setSelectedScheduleDay(null); setShowScheduleMore(true); }}
                            className="px-2 py-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-all"
                          >
                            更多
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              )}
              {scheduleView === 'week' && (
                <motion.div key="week" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>
                  {(() => {
                    const today = new Date();
                    const currentDay = today.getDay();
                    const monday = new Date(today);
                    monday.setDate(today.getDate() - (currentDay === 0 ? 6 : currentDay - 1));
                    const weekDays = Array.from({ length: 7 }, (_, i) => {
                      const d = new Date(monday);
                      d.setDate(monday.getDate() + i);
                      return d;
                    });
                    const dayLabels = ['一','二','三','四','五','六','日'];
                    const shifts = ['白','白','夜','夜','白','休','休'];
                    return (
                      <div className="flex gap-1">
                        {weekDays.map((d, i) => {
                          const isToday = d.toDateString() === today.toDateString();
                          const shift = shifts[i];
                          const isRest = shift === '休';
                          return (
                            <div key={i} onClick={() => { setSelectedScheduleDay(d); setShowScheduleMore(true); }} className={`flex-1 flex flex-col items-center gap-1 py-2 rounded-xl transition-all cursor-pointer hover:scale-105 ${
                              isToday ? 'bg-emerald-50 border border-emerald-200' : 'bg-slate-50/50 border border-transparent'
                            }`}>
                              <span className={`text-[9px] font-bold ${isToday ? 'text-emerald-600' : 'text-slate-400'}`}>{dayLabels[i]}</span>
                              <span className={`text-[11px] font-bold ${isToday ? 'text-emerald-700' : 'text-slate-700'}`}>{d.getDate()}</span>
                              <div className={`px-1 h-5 rounded-md flex items-center justify-center gap-0.5 ${
                                isRest ? 'bg-slate-100 text-slate-400' :
                                shift === '夜' ? 'bg-indigo-100 text-indigo-600' : 'bg-amber-100 text-amber-600'
                              }`}>
                                {isRest ? (
                                  <span className="text-[9px] font-bold">休</span>
                                ) : shift === '夜' ? (
                                  <><Moon size={8} /><span className="text-[8px] font-bold">夜</span></>
                                ) : (
                                  <><Sun size={8} /><span className="text-[8px] font-bold">白</span></>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    );
                  })()}
                </motion.div>
              )}
              {scheduleView === 'month' && (
                <motion.div key="month" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>
                  {(() => {
                    const today = new Date();
                    const year = today.getFullYear();
                    const month = today.getMonth();
                    const firstDay = new Date(year, month, 1).getDay();
                    const daysInMonth = new Date(year, month + 1, 0).getDate();
                    const offset = firstDay === 0 ? 6 : firstDay - 1;
                    const cells = Array.from({ length: 42 }, (_, i) => {
                      const day = i - offset + 1;
                      return day >= 1 && day <= daysInMonth ? day : null;
                    });
                    const getShift = (day: number) => {
                      const dow = new Date(year, month, day).getDay();
                      if (dow === 0 || dow === 6) return '休';
                      return day % 3 === 0 ? '夜' : '白';
                    };
                    return (
                      <div className="space-y-1">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <span className="text-[11px] font-bold text-slate-700">{year}年{month+1}月</span>
                        </div>
                        <div className="grid grid-cols-7 gap-0.5 text-center">
                          {['一','二','三','四','五','六','日'].map(d => (
                            <span key={d} className="text-[8px] text-slate-400 font-bold py-0.5">{d}</span>
                          ))}
                          {cells.map((day, i) => {
                            if (!day) return <div key={i} />;
                            const isToday = day === today.getDate();
                            const shift = getShift(day);
                            return (
                              <div key={i} onClick={() => { setSelectedScheduleDay(new Date(year, month, day)); setShowScheduleMore(true); }} className={`flex flex-col items-center py-0.5 rounded-lg cursor-pointer hover:bg-emerald-50/50 transition-all ${
                                isToday ? 'bg-emerald-50 ring-1 ring-emerald-300' : ''
                              }`}>
                                <span className={`text-[9px] font-bold ${isToday ? 'text-emerald-700' : 'text-slate-600'}`}>{day}</span>
                                <span className={`text-[8px] font-bold mt-0.5 ${
                                  shift === '休' ? 'text-slate-300' :
                                  shift === '夜' ? 'text-indigo-500' : 'text-amber-500'
                                }`}>{shift}</span>
                              </div>
                            );
                          })}
                        </div>
                        <div className="flex items-center justify-center gap-4 pt-1">
                          <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-amber-400" /><span className="text-[8px] text-slate-400 font-bold">白班</span></div>
                          <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-indigo-400" /><span className="text-[8px] text-slate-400 font-bold">夜班</span></div>
                          <div className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-slate-200" /><span className="text-[8px] text-slate-400 font-bold">休息</span></div>
                        </div>
                      </div>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Integrated Tabbed Card - Duty / Message */}
        <div className="bg-white rounded-[32px] border border-slate-100 shadow-sm overflow-hidden flex flex-col">
          {/* Tab Switcher at the top of the card */}
          <div className="px-3.5 pt-3.5 pb-2 border-b border-slate-50">
            <section className="bg-slate-100/80 backdrop-blur-sm p-1 rounded-2xl flex gap-1 w-full relative">
              <div 
                className="absolute top-1 bottom-1 bg-white rounded-xl shadow-sm transition-all duration-300 ease-out"
                style={{
                  width: 'calc(50% - 4px)',
                  left: homeView === 'message' ? '4px' : '50%'
                }}
              />
              <button 
                onClick={() => setHomeView('message')}
                className={`flex-1 py-1.5 rounded-xl text-[11px] font-bold transition-all relative z-10 flex items-center justify-center gap-1.5 ${
                  homeView === 'message' ? 'text-emerald-600' : 'text-slate-400'
                }`}
              >
                消息
                {(unreadMessages.ticket || unreadMessages.system) && (
                  <div className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
                )}
              </button>
              <button 
                onClick={() => setHomeView('duty')}
                className={`flex-1 py-1.5 rounded-xl text-[11px] font-bold transition-all relative z-10 ${
                  homeView === 'duty' ? 'text-emerald-600' : 'text-slate-400'
                }`}
              >
                系统值班
              </button>
            </section>
          </div>

          {/* Dynamic Content Area */}
          <div className="p-3.5">
            <AnimatePresence mode="wait">
            {homeView === 'message' ? (
              <motion.div
                key="message-view"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                {/* Search & Filter Bar */}
                <div className="flex gap-2 mb-2">
                  <div className="flex-1 relative">
                    <Search size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input
                      type="text"
                      placeholder="搜索消息..."
                      value={messageSearchKeyword}
                      onChange={(e) => setMessageSearchKeyword(e.target.value)}
                      className="w-full pl-8 pr-3 py-1.5 bg-slate-50 rounded-lg text-[10px] text-slate-700 placeholder:text-slate-300 border border-transparent focus:border-emerald-200 focus:bg-white outline-none transition-all"
                    />
                  </div>
                  <div className="relative">
                    <button
                      onClick={() => setShowMessageTimeFilter(!showMessageTimeFilter)}
                      className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all ${
                        messageTimeFilter !== 'all'
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
                          : 'bg-slate-50 text-slate-400 border border-transparent hover:bg-slate-100'
                      }`}
                    >
                      <Clock size={11} />
                      {messageTimeFilter === 'all' ? '全部时间' : messageTimeFilter === 'today' ? '今天' : messageTimeFilter === 'week' ? '本周' : '本月'}
                      <ChevronRight size={10} className={`transition-transform ${showMessageTimeFilter ? 'rotate-90' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {showMessageTimeFilter && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          className="absolute top-full right-0 mt-1 bg-white rounded-xl border border-slate-100 shadow-lg z-30 overflow-hidden w-24"
                        >
                          {[
                            { key: 'all', label: '全部时间' },
                            { key: 'today', label: '今天' },
                            { key: 'week', label: '本周' },
                            { key: 'month', label: '本月' },
                          ].map((opt, idx, arr) => (
                            <button
                              key={opt.key}
                              onClick={() => { setMessageTimeFilter(opt.key); setShowMessageTimeFilter(false); }}
                              className={`w-full px-3 py-2 text-left text-[10px] font-medium transition-all ${
                                idx < arr.length - 1 ? 'border-b border-slate-50' : ''
                              } ${
                                messageTimeFilter === opt.key
                                  ? 'bg-emerald-50 text-emerald-600 font-bold'
                                  : 'text-slate-600 hover:bg-slate-50'
                              }`}
                            >
                              {opt.label}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Message Categories */}
                <div className="flex gap-2 mb-3">
                  {[
                    { id: 'ticket', label: '工单消息', hasUnread: unreadMessages.ticket },
                    { id: 'system', label: '系统消息', hasUnread: unreadMessages.system }
                  ].map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setMessageCategory(cat.id as any);
                        if (cat.id === 'ticket') setUnreadMessages(prev => ({ ...prev, ticket: false }));
                        if (cat.id === 'system') setUnreadMessages(prev => ({ ...prev, system: false }));
                      }}
                      className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all flex items-center gap-1.5 ${
                        messageCategory === cat.id 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                          : 'bg-slate-50 text-slate-400 border border-transparent hover:bg-slate-100'
                      }`}
                    >
                      {cat.label}
                      {cat.hasUnread && <div className="w-1 h-1 bg-rose-500 rounded-full" />}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-slate-50 mt-1">
                  {(() => {
                    const allMessages = messageCategory === 'ticket' ? [
                      { id: 1, type: 'success', title: '工单已指派', content: '您有一个新的工单 [BJ-20240328-001] 待处理', time: '刚刚', unread: true, date: '2026-04-16' },
                      { id: 2, type: 'info', title: '工单状态更新', content: '工单 [BJ-20240328-002] 已由主管审批通过', time: '10m', unread: false, date: '2026-04-16' },
                      { id: 3, type: 'alert', title: '工单即将超时', content: '工单 [BJ-20240328-003] 距离截止时间仅剩 30 分钟', time: '1h', unread: false, date: '2026-04-16' },
                      { id: 4, type: 'info', title: '工单已完成', content: '工单 [BJ-20240328-004] 已完成，请确认', time: '1d', unread: false, date: '2026-04-15' },
                      { id: 5, type: 'success', title: '新工单提醒', content: '您被指派了一个紧急工单 [BJ-20240328-005]', time: '3d', unread: false, date: '2026-04-13' },
                    ] : [
                      { id: 101, type: 'alert', title: '系统告警', content: '北京三区 BGP 线路出现波动，请关注监控数据', time: '5m', unread: false, date: '2026-04-16' },
                      { id: 102, type: 'info', title: '维护通知', content: '本周六凌晨 02:00 核心交换机固件升级', time: '2h', unread: false, date: '2026-04-16' },
                      { id: 103, type: 'alert', title: '服务器CPU过高', content: 'A区机房服务器 CPU 使用率超过 90%', time: '1d', unread: false, date: '2026-04-15' },
                      { id: 104, type: 'info', title: '系统升级完成', content: 'OMS 系统已于今日凌晨完成 v2.3 版本升级', time: '5d', unread: false, date: '2026-04-11' },
                    ];
                    const filteredMessages = allMessages.filter((msg) => {
                      const matchesSearch = messageSearchKeyword === '' ||
                        msg.title.toLowerCase().includes(messageSearchKeyword.toLowerCase()) ||
                        msg.content.toLowerCase().includes(messageSearchKeyword.toLowerCase());
                      let matchesTime = true;
                      if (messageTimeFilter === 'today') {
                        matchesTime = msg.date === '2026-04-16';
                      } else if (messageTimeFilter === 'week') {
                        matchesTime = msg.date >= '2026-04-10';
                      } else if (messageTimeFilter === 'month') {
                        matchesTime = msg.date >= '2026-04-01';
                      }
                      return matchesSearch && matchesTime;
                    });
                    if (filteredMessages.length === 0) {
                      return (
                        <div className="text-center py-8">
                          <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-2">
                            <Search size={18} className="text-slate-300" />
                          </div>
                          <p className="text-[11px] text-slate-400">未找到匹配的消息</p>
                        </div>
                      );
                    }
                    return filteredMessages.map((msg) => (
                    <div key={msg.id} onClick={() => setSelectedMessage(msg)} className="flex items-center gap-2.5 py-2.5 first:pt-0 last:pb-0 relative cursor-pointer hover:bg-slate-50 rounded-xl px-1 -mx-1 transition-all">
                      <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                        msg.type === 'alert' ? 'bg-rose-100 text-rose-500' : msg.type === 'success' ? 'bg-emerald-100 text-emerald-500' : 'bg-blue-100 text-blue-500'
                      }`}>
                        {msg.type === 'alert' ? <AlertCircle size={14} /> : msg.type === 'success' ? <CheckCircle2 size={14} /> : <Info size={14} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-0.5">
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-[10px] font-bold text-slate-800">{msg.title}</h4>
                            {msg.unread && <div className="w-1 h-1 bg-rose-500 rounded-full" />}
                          </div>
                          <span className="text-[9px] text-slate-400">{msg.time}</span>
                        </div>
                        <p className="text-[9px] text-slate-500 truncate">{msg.content}</p>
                      </div>
                    </div>
                    ));
                  })()}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="duty-view"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                {(() => {
                  const dutyTeams = [
                    { title: '网络运维', primary: '王春梅', primaryPhone: '13381369452', secondary: '张文旭', secondaryPhone: '13698745210', color: 'bg-blue-500', light: 'bg-blue-50', text: 'text-blue-600' },
                    { title: 'IDC运维', primary: '秦哲飞', primaryPhone: '13693530624', secondary: '黄文选', secondaryPhone: '13887654321', color: 'bg-slate-500', light: 'bg-slate-50', text: 'text-slate-600' },
                    { title: '资产', primary: '李星星', primaryPhone: '15810025820', secondary: '赵海洋', secondaryPhone: '13776543210', color: 'bg-amber-500', light: 'bg-amber-50', text: 'text-amber-600' },
                    { title: '硬件运维', primary: '刘伟', primaryPhone: '13512345678', secondary: '周明', secondaryPhone: '13665432100', color: 'bg-orange-500', light: 'bg-orange-50', text: 'text-orange-600' },
                    { title: 'NOC平台', primary: '刘丽娟', primaryPhone: '13141272968', secondary: '刘会成', secondaryPhone: '13556781234', color: 'bg-indigo-500', light: 'bg-indigo-50', text: 'text-indigo-600' },
                  ];
                  const current = dutyTeams[selectedDutyTeam] || dutyTeams[0];
                  return (
                    <div className="space-y-2.5">
                      {/* Team Chips - horizontal scroll */}
                      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                        {dutyTeams.map((team, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedDutyTeam(idx)}
                            className={`px-2.5 py-1 rounded-lg text-[9px] font-bold transition-all whitespace-nowrap shrink-0 ${
                              selectedDutyTeam === idx
                                ? `${team.color} text-white shadow-sm`
                                : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                            }`}
                          >
                            {team.title}
                          </button>
                        ))}
                      </div>
                      {/* Selected Team Detail Card - swipeable */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={current.title}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          transition={{ duration: 0.15 }}
                          drag="x"
                          dragConstraints={{ left: 0, right: 0 }}
                          dragElastic={0.3}
                          onDragEnd={(_e: any, info: any) => {
                            if (info.offset.x < -50) {
                              setSelectedDutyTeam(prev => Math.min(prev + 1, dutyTeams.length - 1));
                            } else if (info.offset.x > 50) {
                              setSelectedDutyTeam(prev => Math.max(prev - 1, 0));
                            }
                          }}
                          className={`rounded-2xl ${current.light} p-3 space-y-2.5 cursor-grab active:cursor-grabbing`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${current.color}`} />
                              <span className={`text-[12px] font-bold ${current.text}`}>{current.title}</span>
                            </div>
                            <div className="flex gap-1">
                              {dutyTeams.map((_, i) => (
                                <div key={i} className={`w-1 h-1 rounded-full transition-all ${i === selectedDutyTeam ? current.color : 'bg-slate-200'}`} />
                              ))}
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="bg-white rounded-xl p-2.5 shadow-sm relative">
                              <span className="absolute -top-1 -right-1 text-[8px] font-bold text-white bg-emerald-500 px-1.5 py-0.5 rounded-md z-10">主</span>
                              <p className="text-[11px] font-bold text-slate-800 mb-0.5">{current.primary}</p>
                              <div className="flex items-center gap-1">
                                <Phone size={9} className="text-emerald-400" />
                                <span className="text-[9px] text-slate-400 font-mono">{current.primaryPhone}</span>
                              </div>
                            </div>
                            <div className="bg-white rounded-xl p-2.5 shadow-sm relative">
                              <span className="absolute -top-1 -right-1 text-[8px] font-bold text-white bg-slate-400 px-1.5 py-0.5 rounded-md z-10">次</span>
                              <p className="text-[11px] font-bold text-slate-800 mb-0.5">{current.secondary}</p>
                              <div className="flex items-center gap-1">
                                <Phone size={9} className="text-slate-300" />
                                <span className="text-[9px] text-slate-400 font-mono">{current.secondaryPhone}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  );
                })()}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

        {/* Daily Tools Grid - More Compact */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between px-1 relative group">
            <h3 className="text-[14px] font-bold text-slate-800 flex items-center gap-1.5">
              <Wrench size={13} className="text-indigo-500" />
              日常工具
            </h3>
            {/* Tooltip on Hover */}
            <div className="absolute left-0 -top-7 bg-slate-800/90 backdrop-blur-sm text-white text-[10px] px-2.5 py-1.5 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap z-20 translate-y-1 group-hover:translate-y-0 flex items-center gap-1.5 border border-white/10">
              <div className="w-1 h-1 bg-emerald-400 rounded-full animate-pulse" />
              常按工具可以置顶，使用不迷路哦
              <div className="absolute -bottom-1 left-4 w-2 h-2 bg-slate-800/90 rotate-45" />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2.5">
            {TOOLS.map((tool, idx) => {
              let timer: any;
              return (
                <motion.button
                  key={idx}
                  onPointerDown={() => {
                    timer = setTimeout(() => handleToolLongPress(tool), 600);
                  }}
                  onPointerUp={() => clearTimeout(timer)}
                  onPointerLeave={() => clearTimeout(timer)}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    if (tool.name === '机房库存') {
                      setShowInventory(true);
                    }
                    if (tool.name === '检测工具') {
                      setShowDetectionTools(true);
                      setDetectionToolView('menu');
                    }
                    if (tool.name === '入室工单') {
                      setShowRoomEntry(true);
                      setRoomEntryDetailId(null);
                      setRoomEntrySearch('');
                      setRoomEntryDate('');
                    }
                    if (tool.name === '零件上线') {
                      setShowNetParts(true);
                    }
                    if (tool.name === '线下盘点') {
                      setShowOfflineCheck(true);
                    }
                  }}
                  className="flex flex-col items-center justify-center p-1.5 bg-transparent rounded-2xl gap-1 select-none relative"
                >
                  {tool.planned && (
                    <span className="absolute -top-0.5 -right-0.5 text-[7px] font-bold text-slate-400 bg-slate-100 px-1 py-0.5 rounded leading-none z-10">待规划</span>
                  )}
                  <div className={`w-9 h-9 ${tool.color} flex items-center justify-center shrink-0`}>
                    {tool.name === '零件上线' ? (
                      <span className="text-[9px] font-bold text-purple-500 leading-tight text-center">网络<br/>零件</span>
                    ) : (
                      <tool.icon size={18} />
                    )}
                  </div>
                  <span className="text-[11px] font-medium text-slate-600 text-center leading-tight px-1">{tool.name}</span>
                </motion.button>
              );
            })}
          </div>
        </section>

      </main>

      {/* Schedule More Bottom Sheet */}
      <AnimatePresence>
        {showScheduleMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm z-[70] flex items-end"
            onClick={() => { setShowScheduleMore(false); setSelectedScheduleDay(null); }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="w-full bg-white rounded-t-[32px] p-5 pb-8 max-h-[70%] overflow-y-auto"
              onClick={(e: any) => e.stopPropagation()}
            >
              <div className="w-10 h-1 bg-slate-200 rounded-full mx-auto mb-4" />
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[15px] font-bold text-slate-900">{selectedScheduleDay ? `${selectedScheduleDay.getMonth()+1}月${selectedScheduleDay.getDate()}日排班` : '今日排班'}</h3>
                <button
                  onClick={() => { setShowScheduleMore(false); setSelectedScheduleDay(null); }}
                  className="w-7 h-7 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 transition-all"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="space-y-2">
                {(() => {
                  const scheduleDate = selectedScheduleDay || new Date();
                  const dow = scheduleDate.getDay();
                  const dayNum = scheduleDate.getDate();
                  const allStaff = [
                    { name: '刘丽娟', role: '高级运维工程师' },
                    { name: '王春梅', role: '网络运维' },
                    { name: '秦哲飞', role: 'IDC运维' },
                    { name: '李星星', role: '公有云资产' },
                    { name: '刘伟', role: '硬件运维' },
                  ];
                  const getPersonShift = (personIdx: number, d: number, dw: number) => {
                    if (dw === 0 || dw === 6) {
                      return personIdx % 2 === 0 ? { shift: '休息', time: '-', color: 'bg-slate-50 text-slate-400', icon: null as any } : { shift: '白班', time: '08:00 - 20:00', color: 'bg-amber-50 text-amber-600', icon: Sun };
                    }
                    const seed = (personIdx * 7 + d) % 3;
                    if (seed === 0) return { shift: '白班', time: '08:00 - 20:00', color: 'bg-amber-50 text-amber-600', icon: Sun };
                    if (seed === 1) return { shift: '夜班', time: '20:00 - 08:00', color: 'bg-indigo-50 text-indigo-600', icon: Moon };
                    return { shift: '休息', time: '-', color: 'bg-slate-50 text-slate-400', icon: null as any };
                  };
                  return allStaff.map((p, idx) => {
                    const s = getPersonShift(idx, dayNum, dow);
                    return { ...p, ...s };
                  });
                })().map((person, idx) => (
                  <div key={idx} className="flex items-center gap-3 p-3 bg-slate-50/50 rounded-xl border border-slate-100/50">
                    <div className="w-9 h-9 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shrink-0">
                      <span className="text-[11px] font-bold">{person.name.charAt(0)}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[12px] font-bold text-slate-800">{person.name}</span>
                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded ${person.color}`}>{person.shift}</span>
                      </div>
                      <p className="text-[9px] text-slate-400 mt-0.5">{person.role}</p>
                    </div>
                    <span className="text-[9px] text-slate-400 font-mono shrink-0">{person.time}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  const getOrderLogs = (orderId: string) => [
    { operator: '系统', time: '2026-04-10 09:00', remark: '工单创建，等待分配', status: '待分配' },
    { operator: '刘主管', time: '2026-04-10 09:15', remark: '分配给李四处理，任务紧急请优先', status: '未开始' },
    { operator: '李四', time: '2026-04-11 08:30', remark: '已到达现场，开始操作', status: '已开始' },
    ...(orderId === 'TEB20240315002' ? [
      { operator: '李四', time: '2026-04-11 14:00', remark: '物料缺失，等待到货', status: '挂起' },
      { operator: '李四', time: '2026-04-12 10:00', remark: '物料已到，继续操作', status: '已开始' },
    ] : []),
    ...(orderId === 'TEB20240315005' ? [
      { operator: '李四', time: '2026-04-12 16:00', remark: '操作完成，运行正常', status: '已完成' },
    ] : []),
  ];

  const renderOrderDetail = (order: WorkOrder) => (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden relative">
      {/* Header */}
      <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <button 
            onClick={() => {
              setSelectedOrder(null);
              setShowMoreBasicInfo(false);
            }}
            className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-slate-900 tracking-wider">工单详情</h2>
              <StatusBadge status={order.status} />
            </div>
          </div>

          <button 
            onClick={() => setShowActionDrawer(true)}
            className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
          >
            <MoreVertical size={18} />
          </button>
        </div>

        <h3 className="text-sm font-bold text-slate-800 leading-tight text-center flex items-center justify-center gap-1.5">
          <span className="text-emerald-600">{order.ticketNo}</span>
          <span className="text-slate-300">-</span>
          <span>{order.title}</span>
          <button 
            onClick={() => setShowDuration(!showDuration)}
            className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
              showDuration ? 'bg-emerald-500 text-white shadow-sm' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
            }`}
          >
            <Clock size={14} />
          </button>
        </h3>

        {/* Global Duration Info Bar */}
        <AnimatePresence>
          {showDuration && (
            <motion.div 
              initial={{ height: 0, opacity: 0, marginTop: 0 }}
              animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
              exit={{ height: 0, opacity: 0, marginTop: 0 }}
              className="overflow-hidden"
            >
              <div className="flex items-center justify-center gap-6 py-2.5 px-4 bg-slate-50 rounded-2xl border border-slate-100">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-emerald-500 flex items-center justify-center text-white shrink-0">
                    <User size={12} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">当前操作人</span>
                    <span className="text-[11px] text-slate-700 font-bold">{order.staff || '未指派'}</span>
                  </div>
                </div>
                <div className="w-px h-4 bg-slate-200" />
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white shrink-0">
                    <Clock size={12} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">累计用时</span>
                    <span className="text-[11px] text-slate-700 font-mono font-bold">02:15:43</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 pb-24 custom-scrollbar">
        {/* Basic Info Section */}
        <section className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-3">
              <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5">
                <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                基本信息
              </h4>
              <div className={`flex items-center gap-1 px-2 py-0.5 rounded-md border shadow-sm ${
                order.priority === 'high' ? 'bg-rose-50 border-rose-100 text-rose-600' : 
                order.priority === 'medium' ? 'bg-amber-50 border-amber-100 text-amber-600' : 
                'bg-slate-50 border-slate-100 text-slate-600'
              }`}>
                <div className={`w-1 h-1 rounded-full ${
                  order.priority === 'high' ? 'bg-rose-500' : 
                  order.priority === 'medium' ? 'bg-amber-500' : 'bg-slate-400'
                }`} />
                <span className="text-[10px] font-bold">
                  {order.priority === 'high' ? '高优先级' : order.priority === 'medium' ? '中优先级' : '低优先级'}
                </span>
              </div>
            </div>
            <button 
              onClick={() => setShowMoreBasicInfo(!showMoreBasicInfo)}
              className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5 bg-emerald-50 px-2 py-0.5 rounded-md"
            >
              {showMoreBasicInfo ? '收起' : '更多'}
              <ChevronDown size={10} className={`transition-transform ${showMoreBasicInfo ? 'rotate-180' : ''}`} />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
            {order.status === 'pending' ? (
              <>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">主单发起人</span>
                  <span className="text-[11px] text-slate-700 font-bold">{order.creator}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">发起时间</span>
                  <span className="text-[11px] text-slate-700 font-bold">{order.time}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">工单发起人</span>
                  <span className="text-[11px] text-slate-700 font-bold">{order.creator}</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">期望完成时间</span>
                  <span className="text-[11px] text-slate-700 font-bold">{order.expectedTime}</span>
                </div>
              </>
            )}

            <AnimatePresence>
              {showMoreBasicInfo && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="col-span-2 grid grid-cols-2 gap-y-2.5 gap-x-4 overflow-hidden pt-2.5 border-t border-slate-50 mt-0.5"
                >
                  {order.status === 'pending' ? (
                    <>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">外包单发起人</span>
                        <span className="text-[11px] text-slate-700 font-bold">{order.outsourcingRequester}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">期望完成时间</span>
                        <span className="text-[11px] text-slate-700 font-bold">{order.expectedTime}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">操作设备数量</span>
                        <span className="text-[11px] text-slate-700 font-bold">{order.deviceCount}</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">机房</span>
                        <span className="text-[11px] text-slate-700 font-bold">{order.dataCenter}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">发起时间</span>
                        <span className="text-[11px] text-slate-700 font-bold">{order.time}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">工单责任人</span>
                        <span className="text-[11px] text-slate-700 font-bold">{order.responsiblePerson}</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[9px] text-slate-400 font-bold uppercase tracking-tight">外包单发起人</span>
                        <span className="text-[11px] text-slate-700 font-bold">{order.outsourcingRequester}</span>
                      </div>
                    </>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* Operation Objects Section */}
        <section className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-2.5">
            <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5">
              <div className="w-1 h-3 bg-emerald-500 rounded-full" />
              操作对象
            </h4>
            {order.status !== 'pending' && (
              <div className="flex items-center gap-1 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-100">
                <span className="text-[9px] text-slate-400 font-bold uppercase">操作总数量</span>
                <span className="text-[11px] text-emerald-600 font-bold">{order.deviceCount}</span>
              </div>
            )}
          </div>
          {order.operationObjects.length > 0 ? (
            <div className="space-y-2">
              {order.operationObjects.map((obj, idx) => (
                <div key={idx} className="bg-slate-50/50 rounded-xl p-2.5 border border-slate-100/50">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] bg-emerald-100/50 text-emerald-700 px-1.5 py-0.5 rounded font-bold">{obj.category}</span>
                    <span className="text-[11px] text-slate-900 font-bold">x{obj.quantity}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="flex flex-col">
                      <span className="text-[8px] text-slate-400 font-bold uppercase">资产归属</span>
                      <span className="text-[10px] text-slate-600 font-bold truncate">公有云</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] text-slate-400 font-bold uppercase">套餐</span>
                      <span className="text-[10px] text-slate-600 font-bold truncate">{obj.package}</span>
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[8px] text-slate-400 font-bold uppercase">型号</span>
                      <span className="text-[10px] text-slate-600 font-bold truncate">{obj.model}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-[10px] text-slate-400 italic px-1">暂无操作对象</p>
          )}
        </section>

        {/* Operation Details Section */}
        <section className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm">
          <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-2.5">
            <div className="w-1 h-3 bg-emerald-500 rounded-full" />
            操作明细
          </h4>
          <div className="bg-slate-50/50 rounded-xl p-2.5 border border-slate-100/50">
            <p className="text-[10px] text-slate-600 leading-relaxed whitespace-pre-line font-medium">
              {order.operationDetails || '暂无操作明细'}
            </p>
          </div>
        </section>

        {/* Remarks Section */}
        <section className="bg-white rounded-2xl p-3.5 border border-slate-100 shadow-sm">
          <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-2.5">
            <div className="w-1 h-3 bg-emerald-500 rounded-full" />
            备注说明
          </h4>
          <div className="bg-slate-50/50 rounded-xl p-2.5 border border-slate-100/50">
            <p className="text-[10px] text-slate-600 leading-relaxed font-medium">
              {order.remarks || '暂无备注'}
            </p>
          </div>
        </section>
      </div>

      {/* Slide to Assign for Pending Orders */}
      {order.status === 'pending' && (
        <div key={`assign-${order.id}`} className="absolute bottom-[80px] left-0 right-0 px-5 pb-4 pt-3 bg-white/90 backdrop-blur-md border-t border-slate-100 z-50 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
          <SlideToUnlock 
            text="右滑开始分配"
            onUnlock={() => {
              setShowActionModal({ type: 'assign', title: '任务分配' });
            }} 
          />
        </div>
      )}

      {/* Slide Tip Toast */}
      <AnimatePresence>
        {orderSlideTip && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0 flex items-center justify-center z-[60] px-6"
          >
            <div className="bg-emerald-500 text-white text-[12px] font-bold px-5 py-2.5 rounded-2xl shadow-lg shadow-emerald-200/50 flex items-center gap-2">
              <CheckCircle2 size={15} />
              {orderSlideTip}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide to Start for Unstarted Orders */}
      {order.status === 'unstarted' && (
        <div key={order.id} className="absolute bottom-[80px] left-0 right-0 px-5 pb-4 pt-3 bg-white/90 backdrop-blur-md border-t border-slate-100 z-50 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
          <SlideToUnlock 
            onUnlock={() => {
              setOrders(prev => prev.map(o => 
                o.id === order.id ? { ...o, status: 'processing' } : o
              ));
              setSelectedOrder(prev => prev ? { ...prev, status: 'processing' } : null);
              setOrderSlideTip('工单已开始，请操作');
              setTimeout(() => setOrderSlideTip(null), 2500);
            }} 
          />
        </div>
      )}

      {/* Slide to Resume for Suspended Orders */}
      {order.status === 'suspended' && (
        <div key={`resume-${order.id}`} className="absolute bottom-[80px] left-0 right-0 px-5 pb-4 pt-3 bg-white/90 backdrop-blur-md border-t border-slate-100 z-50 shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)]">
          <SlideToUnlock 
            text="右滑取消挂起"
            onUnlock={() => {
              setOrders(prev => prev.map(o => 
                o.id === order.id ? { ...o, status: 'processing' } : o
              ));
              setSelectedOrder(prev => prev ? { ...prev, status: 'processing' } : null);
              setOrderSlideTip('挂起已取消，请开始操作');
              setTimeout(() => setOrderSlideTip(null), 2500);
            }} 
          />
        </div>
      )}

      {/* Action Modal */}
      <AnimatePresence>
        {showActionModal && (
          <div className="absolute inset-0 z-[70] flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowActionModal(null);
                setActionDescription('');
                setActionAttachment(null);
                setTransferTo('');
                setSupervisor('');
              }}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-sm bg-white rounded-[32px] overflow-hidden relative z-10 shadow-2xl border border-slate-100"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5">
                    <div className={`w-8 h-8 ${
                      showActionModal.type === 'start' ? 'bg-emerald-50 text-emerald-600' : 
                      showActionModal.type === 'transfer' ? 'bg-blue-50 text-blue-600' :
                      'bg-amber-50 text-amber-600'
                    } rounded-xl flex items-center justify-center`}>
                      {showActionModal.type === 'start' ? <Play size={16} /> : 
                       showActionModal.type === 'transfer' ? <ArrowRightLeft size={16} /> :
                       <MessageSquareText size={16} />}
                    </div>
                    <h3 className="text-sm font-bold text-slate-900">{showActionModal.title}</h3>
                  </div>
                  <button 
                    onClick={() => {
                      setShowActionModal(null);
                      setActionDescription('');
                      setActionAttachment(null);
                      setTransferTo('');
                      setSupervisor('');
                    }}
                    className="w-7 h-7 bg-slate-50 text-slate-400 rounded-full flex items-center justify-center hover:bg-slate-100 transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>

                <div className="space-y-5">
                  {(showActionModal.type === 'transfer' || showActionModal.type === 'assign') && (
                    <>
                      <div className={showActionModal.type === 'assign' ? 'space-y-4' : 'grid grid-cols-2 gap-3'}>
                        <div>
                          <div className="flex items-center gap-1 mb-2 px-1">
                            <span className="text-rose-500 text-sm font-bold">*</span>
                            <label className="text-[11px] font-bold text-slate-600">
                              {showActionModal.type === 'transfer' ? '转交人' : '接手人'}
                            </label>
                          </div>
                          <select 
                            value={showActionModal.type === 'transfer' ? transferTo : assignTo}
                            onChange={(e) => showActionModal.type === 'transfer' ? setTransferTo(e.target.value) : setAssignTo(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-[12px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-300 transition-all appearance-none"
                          >
                            <option value="">{showActionModal.type === 'transfer' ? '请选择转交人' : '请选择接手人'}</option>
                            <option value="李四">李四 (网络工程师)</option>
                            <option value="王五">王五 (系统工程师)</option>
                            <option value="赵六">赵六 (安全工程师)</option>
                          </select>
                        </div>
                        <div>
                          <div className="flex items-center gap-1 mb-2 px-1">
                            <span className="text-rose-500 text-sm font-bold">*</span>
                            <label className="text-[11px] font-bold text-slate-600">监督人</label>
                          </div>
                          <select 
                            value={supervisor}
                            onChange={(e) => setSupervisor(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-3 text-[12px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-300 transition-all appearance-none"
                          >
                            <option value="">请选择监督人</option>
                            <option value="刘主管">刘主管</option>
                            <option value="陈经理">陈经理</option>
                          </select>
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <div className="flex items-center gap-1 mb-2 px-1">
                      <span className="text-rose-500 text-sm font-bold">*</span>
                      <label className="text-[11px] font-bold text-slate-600">
                        {showActionModal.type === 'transfer' ? '转交说明' : 
                         showActionModal.type === 'assign' ? '分配说明' :
                         showActionModal.type === 'suspend' ? '挂起说明' : '信息说明'}
                      </label>
                    </div>
                    <textarea 
                      value={actionDescription}
                      onChange={(e) => setActionDescription(e.target.value)}
                      placeholder={`请输入${showActionModal.title}的相关说明...`}
                      className="w-full h-24 bg-slate-50 border border-slate-200 rounded-2xl p-3 text-[12px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-300 transition-all resize-none placeholder:text-slate-300"
                    />
                    {/* Common Phrases */}
                    <div className="mt-2 flex flex-wrap gap-1.5 px-1">
                      {(showActionModal.type === 'start' ? [
                        '已到达现场，准备开始',
                        '设备就绪，开始执行',
                        '环境检查完成'
                      ] : showActionModal.type === 'feedback' ? [
                        '操作完成，运行正常',
                        '发现异常，需排查',
                        '进度正常，持续观察'
                      ] : showActionModal.type === 'suspend' ? [
                        '物料缺失，等待到货',
                        '环境受限，无法继续',
                        '需跨部门协调'
                      ] : showActionModal.type === 'assign' ? [
                        '任务紧急，请优先处理',
                        '按计划执行',
                        '注意操作规范'
                      ] : [
                        '超出权限范围',
                        '需专业人员协助',
                        '交接班，请接手'
                      ]).map((phrase, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActionDescription(phrase)}
                          className="text-[10px] text-slate-400 bg-slate-50 hover:bg-emerald-50 hover:text-emerald-600 px-2 py-1 rounded-lg border border-slate-100 transition-all active:scale-95"
                        >
                          {phrase}
                        </button>
                      ))}
                    </div>
                  </div>

                  {showActionModal.type === 'feedback' && (
                    <div>
                      <div className="flex items-center gap-1 mb-2 px-1">
                        <label className="text-[11px] font-bold text-slate-600">附件信息</label>
                        <span className="text-[10px] text-slate-300 font-medium">(选填)</span>
                      </div>
                      <div className="relative">
                        <input 
                          type="file" 
                          id="action-file"
                          className="hidden" 
                          onChange={(e) => setActionAttachment(e.target.files?.[0] || null)}
                        />
                        <label 
                          htmlFor="action-file"
                          className="flex items-center gap-3 p-3 bg-slate-50 border border-dashed border-slate-200 rounded-2xl cursor-pointer hover:bg-slate-100 transition-all group"
                        >
                          <div className="w-8 h-8 bg-white text-slate-400 rounded-lg flex items-center justify-center shadow-sm group-hover:text-emerald-500 transition-colors">
                            <Paperclip size={14} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] font-bold text-slate-600 truncate">
                              {actionAttachment ? actionAttachment.name : '点击上传附件'}
                            </p>
                            <p className="text-[9px] text-slate-400">支持图片、文档等格式</p>
                          </div>
                          {actionAttachment && (
                            <button 
                              onClick={(e) => {
                                e.preventDefault();
                                setActionAttachment(null);
                              }}
                              className="p-1 text-slate-300 hover:text-rose-500 transition-colors"
                            >
                              <X size={12} />
                            </button>
                          )}
                        </label>
                      </div>
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 mt-8">
                  <button 
                    onClick={() => {
                      setShowActionModal(null);
                      setActionDescription('');
                      setActionAttachment(null);
                      setTransferTo('');
                      setAssignTo('');
                      setSupervisor('');
                    }}
                    className="py-3 bg-slate-50 text-slate-500 text-[12px] font-bold rounded-2xl hover:bg-slate-100 transition-all"
                  >
                    取消
                  </button>
                  <button 
                    disabled={
                      !actionDescription.trim() || 
                      (showActionModal.type === 'transfer' && (!transferTo || !supervisor)) ||
                      (showActionModal.type === 'assign' && (!assignTo || !supervisor))
                    }
                    onClick={() => {
                      // Handle submit logic here
                      if (showActionModal.type === 'start' && selectedOrder) {
                        setOrders(prev => prev.map(o => 
                          o.id === selectedOrder.id ? { ...o, status: 'processing' } : o
                        ));
                        setSelectedOrder(prev => prev ? { ...prev, status: 'processing' } : null);
                      }

                      if (showActionModal.type === 'assign' && selectedOrder) {
                        setOrders(prev => prev.map(o => 
                          o.id === selectedOrder.id ? { ...o, status: 'unstarted' } : o
                        ));
                        setSelectedOrder(null); // Return to list
                        setTicketStage(0); // Return to first stage (which might be '待分配' or '未开始' depending on role)
                      }

                      if (showActionModal.type === 'suspend' && selectedOrder) {
                        setOrders(prev => prev.map(o => 
                          o.id === selectedOrder.id ? { ...o, status: 'suspended' } : o
                        ));
                        setSelectedOrder(null); // Return to list
                        setTicketStage(1); // Ensure we are in "In-progress" stage
                        setTicketSubStage('suspended'); // Set sub-filter to "Suspended"
                      }
                      
                      setShowActionModal(null);
                      setActionDescription('');
                      setActionAttachment(null);
                      setTransferTo('');
                      setSupervisor('');
                    }}
                    className={`py-3 text-[12px] font-bold rounded-2xl transition-all shadow-sm ${
                      (actionDescription.trim() && (showActionModal.type !== 'transfer' || (transferTo && supervisor)))
                        ? 'bg-emerald-500 text-white shadow-emerald-200 hover:bg-emerald-600 active:scale-95' 
                        : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                    }`}
                  >
                    提交
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Action Drawer */}
      <AnimatePresence>
        {showActionDrawer && (
          <div className="absolute inset-0 z-[60] flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowActionDrawer(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="h-full w-[200px] bg-white rounded-l-[32px] p-5 pt-14 relative z-10 shadow-2xl flex flex-col"
            >
              <button 
                onClick={() => setShowActionDrawer(false)}
                className="absolute left-5 top-8 w-7 h-7 bg-slate-50 text-slate-400 rounded-lg flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
              >
                <ChevronRight size={16} />
              </button>

              <div className="flex-1 overflow-y-auto no-scrollbar space-y-5 mt-2">
                <div>
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">工单操作项</h5>
                  <div className="space-y-1">
                    {[
                      ...(order.status !== 'completed' ? [{ 
                        icon: ArrowRightLeft, 
                        label: '转交任务', 
                        color: 'text-blue-500', 
                        bg: 'bg-blue-50', 
                        action: () => {
                          setShowActionModal({ type: 'transfer', title: '转交任务' });
                          setShowActionDrawer(false);
                        } 
                      }] : []),
                      ...(order.status !== 'unstarted' && order.status !== 'processing' && order.status !== 'completed' ? [{ 
                        icon: Play, 
                        label: '开始操作', 
                        color: 'text-emerald-500', 
                        bg: 'bg-emerald-50',
                        action: () => {
                          setOrders(prev => prev.map(o => 
                            o.id === order.id ? { ...o, status: 'processing' } : o
                          ));
                          setSelectedOrder(prev => prev ? { ...prev, status: 'processing' } : null);
                          setShowActionDrawer(false);
                        }
                      }] : []),
                      ...(order.status === 'processing' ? [{ 
                        icon: Pause, 
                        label: '挂起工单', 
                        color: 'text-amber-500', 
                        bg: 'bg-amber-50',
                        action: () => {
                          setShowActionModal({ type: 'suspend', title: '挂起工单' });
                          setShowActionDrawer(false);
                        }
                      }] : []),
                      { 
                        icon: MessageSquareText, 
                        label: '反馈信息', 
                        color: 'text-indigo-500', 
                        bg: 'bg-indigo-50',
                        action: () => {
                          setShowActionModal({ type: 'feedback', title: '反馈信息' });
                          setShowActionDrawer(false);
                        }
                      },
                    ].map((item, idx) => (
                      <button 
                        key={idx} 
                        onClick={item.action}
                        className="w-full flex items-center gap-2.5 p-2.5 bg-white hover:bg-slate-50 active:bg-slate-100 rounded-xl transition-all group"
                      >
                        <div className={`w-7 h-7 ${item.bg} ${item.color} rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}>
                          <item.icon size={12} />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-slate-50">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">其他类</h5>
                  <div className="space-y-1">
                    {[
                      { icon: History, label: '查看日志', color: 'text-slate-500', bg: 'bg-slate-50', action: () => { setShowOrderLog(true); setShowActionDrawer(false); } },
                      { icon: BookOpen, label: '操作手册', color: 'text-indigo-500', bg: 'bg-indigo-50', action: () => {} },
                    ].map((item, idx) => (
                      <button 
                        key={idx}
                        onClick={item.action}
                        className="w-full flex items-center gap-2.5 p-2.5 bg-white hover:bg-slate-50 active:bg-slate-100 rounded-xl transition-all group"
                      >
                        <div className={`w-7 h-7 ${item.bg} ${item.color} rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}>
                          <item.icon size={12} />
                        </div>
                        <span className="text-[11px] font-bold text-slate-600">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Order Log Modal */}
      <AnimatePresence>
        {showOrderLog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowOrderLog(false)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-end justify-center"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full bg-white rounded-t-[28px] shadow-2xl max-h-[75%] flex flex-col"
            >
              <div className="flex justify-center pt-3 pb-1">
                <div className="w-10 h-1 bg-slate-200 rounded-full" />
              </div>
              <div className="flex items-center justify-between px-5 pb-3 border-b border-slate-100">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <History size={16} className="text-slate-500" />
                  操作日志
                </h3>
                <button onClick={() => setShowOrderLog(false)} className="w-7 h-7 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100">
                  <X size={14} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-5 py-4 custom-scrollbar">
                <div className="relative">
                  <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-slate-100" />
                  <div className="space-y-4">
                    {getOrderLogs(order.id).map((log, idx) => {
                      const statusColors: Record<string, string> = {
                        '待分配': 'bg-slate-100 text-slate-500',
                        '未开始': 'bg-blue-50 text-blue-500',
                        '已开始': 'bg-emerald-50 text-emerald-600',
                        '挂起': 'bg-amber-50 text-amber-600',
                        '已完成': 'bg-green-50 text-green-600',
                      };
                      const isLast = idx === getOrderLogs(order.id).length - 1;
                      return (
                        <div key={idx} className="flex gap-3 relative">
                          <div className={`w-4 h-4 rounded-full border-2 shrink-0 mt-0.5 z-10 ${
                            isLast ? 'bg-emerald-500 border-emerald-500' : 'bg-white border-slate-300'
                          }`} />
                          <div className="flex-1 pb-1">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[12px] font-bold text-slate-800">{log.operator}</span>
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md ${statusColors[log.status] || 'bg-slate-100 text-slate-500'}`}>
                                {log.status}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600 leading-relaxed mb-1">{log.remark}</p>
                            <p className="text-[9px] text-slate-300 font-mono">{log.time}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const renderOrdersContent = () => {
    if (selectedOrder) {
      return renderOrderDetail(selectedOrder);
    }

    return (
      <div className="flex-1 flex flex-col bg-slate-50">
      {/* Header */}
      <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-slate-900">工单管理</h2>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setUserRole(userRole === 'supervisor' ? 'staff' : 'supervisor')}
              className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
              title={userRole === 'supervisor' ? '切换为普通用户' : '切换为机房主管'}
            >
              <Users size={16} />
            </button>
            <button 
              onClick={() => setShowSearch(!showSearch)}
              className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                showSearch ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-50 text-slate-400'
              }`}
            >
              <Search size={16} />
            </button>
          </div>
        </div>

        {/* Search and Stage Tabs */}
        <div className="space-y-3">
          <AnimatePresence>
            {showSearch && (
              <motion.div 
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="relative mb-2">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                  <input 
                    type="text" 
                    placeholder="搜索工单号、SN、关键字..." 
                    value={ticketSearch}
                    onChange={(e) => setTicketSearch(e.target.value)}
                    className="w-full pl-10 pr-10 py-2 bg-slate-50 border border-slate-100 rounded-xl text-[12px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 transition-all"
                  />
                  <button className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-500 transition-colors">
                    <Scan size={14} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2.5">
            <div className="flex bg-slate-100/50 p-1 rounded-xl gap-1">
              {stages.map((stage, idx) => {
                const isCompletedHidden = stage.name === '已完成' && !showCompletedOrders;
                if (isCompletedHidden) {
                  return null;
                }
                return (
                <button
                  key={idx}
                  onClick={() => {
                    setTicketStage(idx);
                    setTicketSubStage(null);
                  }}
                  className={`flex-1 py-2 rounded-lg text-[11px] font-bold transition-all ${
                    ticketStage === idx 
                      ? 'bg-white text-emerald-600 shadow-sm' 
                      : 'text-slate-400 hover:text-slate-600'
                  } ${(stage.name === '已完成' && !showCompletedOrders) ? 'opacity-50 flex-none px-3' : ''}`}
                >
                  {stage.name}
                  <span className="ml-1 opacity-50">
                    ({orders.filter(o => stage.statuses.includes(o.status)).length})
                  </span>
                </button>
                );
              })}
              {/* Toggle completed visibility */}
              <button
                onClick={() => {
                  setShowCompletedOrders(!showCompletedOrders);
                  const completedIdx = stages.findIndex(s => s.name === '已完成');
                  if (!showCompletedOrders) {
                    setTicketStage(completedIdx);
                    setTicketSubStage(null);
                  } else if (ticketStage === completedIdx) {
                    setTicketStage(0);
                  }
                }}
                  className={`w-7 shrink-0 flex items-center justify-center rounded-lg transition-all ${
                    showCompletedOrders ? 'bg-white text-emerald-500 shadow-sm' : 'text-slate-300 hover:text-slate-400'
                  }`}
                title={showCompletedOrders ? '隐藏已完成' : '显示已完成'}
              >
                <MoreHorizontal size={14} />
              </button>
            </div>

            {/* Sub-stage Tips for "进行中" */}
            {ticketStage === 1 && (
              <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 no-scrollbar px-0.5">
                {[
                  { label: '全部', value: null, count: orders.filter(o => stages[1].statuses.includes(o.status)).length },
                  ...(userRole === 'supervisor' ? [{ label: '未开始', value: 'unstarted', count: orders.filter(o => o.status === 'unstarted').length }] : []),
                  { label: '已开始', value: 'processing', count: orders.filter(o => o.status === 'processing').length },
                  { label: '挂起', value: 'suspended', count: orders.filter(o => o.status === 'suspended').length },
                ].map((sub) => (
                  <button
                    key={sub.label}
                    onClick={() => setTicketSubStage(sub.value)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all border ${
                      ticketSubStage === sub.value
                        ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                        : 'bg-white text-slate-500 border-slate-100'
                    }`}
                  >
                    {sub.label}
                    <span className={`ml-1 ${ticketSubStage === sub.value ? 'text-white/70' : 'text-slate-300'}`}>
                      {sub.count}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ticket List */}
      <div className="flex-1 px-4 mt-3 overflow-y-auto pb-24 custom-scrollbar">
        <div className="space-y-2">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order) => (
              <motion.div 
                key={order.id}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedOrder(order)}
                className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all group cursor-pointer active:scale-[0.98]"
              >
                <div className="flex items-center justify-between mb-1.5">
                  <h4 className="text-[12px] font-bold text-slate-800 leading-tight flex-1 mr-2 truncate">
                    <span className="text-emerald-600 mr-1.5">{order.ticketNo}</span>
                    {order.title}
                  </h4>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <StatusBadge status={order.status} />
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      order.priority === 'high' ? 'bg-rose-500' : 
                      order.priority === 'medium' ? 'bg-amber-500' : 'bg-slate-400'
                    }`} />
                    <span className="text-[10px] text-slate-500 font-bold">
                      {order.priority === 'high' ? '高' : 
                       order.priority === 'medium' ? '中' : '低'}
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-2 border-t border-slate-50">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase w-12">机房</span>
                    <span className="text-[10px] text-slate-600 font-bold truncate">{order.dataCenter}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase w-12">外包发单人</span>
                    <span className="text-[10px] text-slate-600 font-bold truncate">{order.outsourcingRequester}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase w-12">期望完成</span>
                    <span className="text-[10px] text-slate-600 font-bold truncate">{order.expectedTime}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-slate-400 font-bold uppercase w-12">当前操作人</span>
                    <span className="text-[10px] text-slate-600 font-bold truncate">{order.staff || '未指派'}</span>
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="py-20 text-center">
              <div className="w-16 h-16 bg-white rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
                <ClipboardList size={28} className="text-slate-200" />
              </div>
              <p className="text-xs text-slate-400 font-medium">暂无相关工单</p>
            </div>
          )}
        </div>
      </div>
    </div>
    );
  };

  const renderInventoryContent = () => {
    // Get all items for current category
    const allCategoryItems = MOCK_INVENTORY.filter(item => item.category === inventoryCategory);
    const totalCount = allCategoryItems.reduce((s, i) => s + i.quantity, 0);

    // Apply filters
    const filteredInventory = MOCK_INVENTORY.filter(item => {
      const matchesCategory = item.category === inventoryCategory;
      const matchesSearch = inventorySearch.trim() === '' || 
        item.sn.toLowerCase().includes(inventorySearch.toLowerCase()) ||
        item.name.toLowerCase().includes(inventorySearch.toLowerCase()) ||
        item.model.toLowerCase().includes(inventorySearch.toLowerCase());
      // Server-specific filters
      const matchesLocation = !filterLocation || item.location === filterLocation;
      const matchesVendor = !filterVendor || item.vendor === filterVendor;
      const matchesAssetOwner = !filterAssetOwner || item.assetOwner === filterAssetOwner;
      const matchesModel = !filterModel || item.model === filterModel;
      const matchesRackPosition = !filterRackPosition || (item.rackPosition || '').includes(filterRackPosition);
      const matchesSource = !filterSource || item.source === filterSource;
      return matchesCategory && matchesSearch && matchesLocation && matchesVendor && matchesAssetOwner && matchesModel && matchesRackPosition && matchesSource;
    });
    const filteredCount = filteredInventory.reduce((s, i) => s + i.quantity, 0);

    const hasActiveFilters = !!(filterLocation || filterVendor || filterAssetOwner || filterModel || filterRackPosition || filterSource);
    const clearAllFilters = () => {
      setFilterLocation(''); setFilterVendor(''); setFilterAssetOwner('');
      setFilterModel(''); setFilterRackPosition(''); setFilterSource('');
    };

    // Get unique values for filter dropdowns (from server items)
    const serverItems = MOCK_INVENTORY.filter(i => i.category === inventoryCategory);
    const uniqueLocations = [...new Set(serverItems.map(i => i.location))];
    const uniqueVendors = [...new Set(serverItems.map(i => i.vendor).filter(Boolean))];
    const uniqueAssetOwners = [...new Set(serverItems.map(i => i.assetOwner).filter(Boolean))];
    const uniqueModels = [...new Set(serverItems.map(i => i.model))];
    const uniqueSources = [...new Set(serverItems.map(i => i.source).filter(Boolean))];

    // Stats data for 服务器统计 and 配件统计
    const serverStats = [
      { label: '总数', value: MOCK_INVENTORY.filter(i => i.category === '服务器').length, color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: '在库', value: MOCK_INVENTORY.filter(i => i.category === '服务器' && i.status === '在库').length, color: 'text-emerald-600', bg: 'bg-emerald-50' },
      { label: '已出库', value: MOCK_INVENTORY.filter(i => i.category === '服务器' && i.status === '已出库').length, color: 'text-amber-600', bg: 'bg-amber-50' },
      { label: '维修中', value: MOCK_INVENTORY.filter(i => i.category === '服务器' && i.status === '维修中').length, color: 'text-rose-600', bg: 'bg-rose-50' },
    ];
    const partsStats = [
      { label: '内存条', value: MOCK_INVENTORY.filter(i => i.category === '服务器配件' && i.name.includes('内存')).reduce((s, i) => s + i.quantity, 0), unit: '条', color: 'text-indigo-600', bg: 'bg-indigo-50' },
      { label: 'CPU', value: MOCK_INVENTORY.filter(i => i.category === '服务器配件' && i.name.includes('CPU')).reduce((s, i) => s + i.quantity, 0), unit: '颗', color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'SSD硬盘', value: MOCK_INVENTORY.filter(i => i.category === '服务器配件' && i.name.includes('SSD')).reduce((s, i) => s + i.quantity, 0), unit: '块', color: 'text-teal-600', bg: 'bg-teal-50' },
      { label: '网卡', value: MOCK_INVENTORY.filter(i => i.category === '服务器配件' && i.name.includes('网卡')).reduce((s, i) => s + i.quantity, 0), unit: '张', color: 'text-purple-600', bg: 'bg-purple-50' },
    ];

    const isStatsView = inventoryCategory === '服务器统计' || inventoryCategory === '配件统计';
    const isServerView = inventoryCategory === '服务器';

    const statusStyles: Record<string, string> = {
      '在库': 'bg-emerald-50 text-emerald-600 border-emerald-100',
      '已出库': 'bg-amber-50 text-amber-600 border-amber-100',
      '维修中': 'bg-blue-50 text-blue-600 border-blue-100',
      '报废': 'bg-slate-100 text-slate-500 border-slate-200',
    };

    return (
      <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
        {/* Header */}
        <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100 shrink-0">
          <div className="flex items-center justify-between mb-4">
            <button 
              onClick={() => { setShowInventory(false); setInventorySearch(''); clearAllFilters(); setShowFilters(false); }}
              className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Box size={20} className="text-amber-500" />
              机房库存
            </h2>
            <div className="w-8" />
          </div>

          {/* Search Bar with Scan */}
          <div className="relative mb-3">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
            <input 
              type="text" 
              placeholder="输入SN号快速搜索..." 
              value={inventorySearch}
              onChange={(e) => setInventorySearch(e.target.value)}
              className="w-full pl-10 pr-20 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-[12px] focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:bg-white transition-all"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <button 
                onClick={() => setShowFilters(!showFilters)}
                className={`p-1 rounded-lg transition-all ${showFilters || hasActiveFilters ? 'text-emerald-500 bg-emerald-50' : 'text-slate-400 hover:text-emerald-500'}`}
                title="筛选条件"
              >
                <Settings size={13} />
                {hasActiveFilters && <div className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 bg-rose-500 rounded-full" />}
              </button>
              <button 
                onClick={() => {
                  const mockScannedSN = 'SRV-2024-A001';
                  setInventorySearch(mockScannedSN);
                }}
                className="p-1 text-slate-400 hover:text-emerald-500 transition-colors"
                title="扫码搜索"
              >
                <Scan size={13} />
              </button>
            </div>
          </div>

          {/* Filter Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mb-3"
              >
                <div className="bg-slate-50 rounded-xl p-3 border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <Settings size={10} />
                      筛选条件
                    </span>
                    {hasActiveFilters && (
                      <button onClick={clearAllFilters} className="text-[10px] text-rose-500 font-bold bg-rose-50 px-2 py-0.5 rounded-md hover:bg-rose-100 transition-colors">
                        清除全部
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[9px] text-slate-400 font-bold mb-0.5 block">机房</label>
                      <select value={filterLocation} onChange={(e) => setFilterLocation(e.target.value)} className="w-full bg-white border border-slate-100 rounded-lg p-1.5 text-[11px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 appearance-none">
                        <option value="">全部</option>
                        {uniqueLocations.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[9px] text-slate-400 font-bold mb-0.5 block">厂商</label>
                      <select value={filterVendor} onChange={(e) => setFilterVendor(e.target.value)} className="w-full bg-white border border-slate-100 rounded-lg p-1.5 text-[11px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 appearance-none">
                        <option value="">全部</option>
                        {uniqueVendors.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[9px] text-slate-400 font-bold mb-0.5 block">资产归属</label>
                      <select value={filterAssetOwner} onChange={(e) => setFilterAssetOwner(e.target.value)} className="w-full bg-white border border-slate-100 rounded-lg p-1.5 text-[11px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 appearance-none">
                        <option value="">全部</option>
                        {uniqueAssetOwners.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[9px] text-slate-400 font-bold mb-0.5 block">型号</label>
                      <select value={filterModel} onChange={(e) => setFilterModel(e.target.value)} className="w-full bg-white border border-slate-100 rounded-lg p-1.5 text-[11px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 appearance-none">
                        <option value="">全部</option>
                        {uniqueModels.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-[9px] text-slate-400 font-bold mb-0.5 block">机架位</label>
                      <input value={filterRackPosition} onChange={(e) => setFilterRackPosition(e.target.value)} placeholder="如 A03-U12" className="w-full bg-white border border-slate-100 rounded-lg p-1.5 text-[11px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 placeholder:text-slate-300" />
                    </div>
                    <div>
                      <label className="text-[9px] text-slate-400 font-bold mb-0.5 block">来源</label>
                      <select value={filterSource} onChange={(e) => setFilterSource(e.target.value)} className="w-full bg-white border border-slate-100 rounded-lg p-1.5 text-[11px] text-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/30 appearance-none">
                        <option value="">全部</option>
                        {uniqueSources.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Category Tabs - Scrollable */}
          <div className="flex gap-1.5 overflow-x-auto pb-1 no-scrollbar -mx-1 px-1">
            {INVENTORY_CATEGORIES.map((cat) => {
              const count = cat.id === '服务器统计' || cat.id === '配件统计' 
                ? null 
                : MOCK_INVENTORY.filter(i => i.category === cat.id).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => { setInventoryCategory(cat.id); clearAllFilters(); setInventorySearch(''); }}
                  className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold whitespace-nowrap transition-all border shrink-0 ${
                    inventoryCategory === cat.id
                      ? 'bg-emerald-500 text-white border-emerald-500 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <cat.icon size={10} />
                  {cat.id}
                  {count !== null && (
                    <span className={`ml-0.5 ${inventoryCategory === cat.id ? 'text-white/70' : 'text-slate-300'}`}>
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inventory Count Bar */}
        {!isStatsView && (
          <div className="px-5 py-2 flex items-center justify-between bg-white/60 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-500 font-bold">库存总量</span>
              <span className="text-[13px] text-emerald-600 font-bold">{totalCount}</span>
              <span className="text-[11px] text-slate-400">台</span>
            </div>
            {hasActiveFilters && (
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-slate-500 font-bold">筛选结果</span>
                <span className="text-[13px] text-blue-600 font-bold">{filteredCount}</span>
                <span className="text-[11px] text-slate-400">台</span>
              </div>
            )}
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 mt-3 pb-24 custom-scrollbar">
          <AnimatePresence mode="wait">
            {isStatsView ? (
              <motion.div
                key={inventoryCategory}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                {/* Stats Header */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h3 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                    {inventoryCategory === '服务器统计' ? '服务器状态概览' : '配件库存概览'}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {(inventoryCategory === '服务器统计' ? serverStats : partsStats).map((stat, idx) => (
                      <div key={idx} className={`${stat.bg} rounded-xl p-3 flex flex-col items-center gap-1`}>
                        <span className={`text-xl font-bold ${stat.color}`}>{stat.value}</span>
                        <span className="text-[10px] text-slate-500 font-bold">
                          {stat.label}{'unit' in stat ? ` (${(stat as any).unit})` : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Inventory detail list for stats view */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h3 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                    明细列表
                  </h3>
                  <div className="space-y-2">
                    {MOCK_INVENTORY
                      .filter(i => inventoryCategory === '服务器统计' ? i.category === '服务器' : i.category === '服务器配件')
                      .map((item) => (
                        <div key={item.id} className="bg-slate-50/50 rounded-xl p-2.5 border border-slate-100/50">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] font-bold text-slate-800 truncate flex-1">{item.name}</span>
                            <span className={`text-[9px] px-1.5 py-0.5 rounded-md border font-bold ${statusStyles[item.status]}`}>
                              {item.status}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 text-[9px] text-slate-400">
                            <span className="font-mono">{item.sn}</span>
                            <span>·</span>
                            <span>数量: {item.quantity}{item.unit}</span>
                          </div>
                        </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : isServerView ? (
              /* Server-specific list view */
              <motion.div
                key="server-list"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-2"
              >
                {filteredInventory.length > 0 ? (
                  filteredInventory.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] text-emerald-600 font-mono font-bold">{item.sn}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-md border font-bold ${statusStyles[item.status]}`}>
                          {item.status}
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-x-3 gap-y-1.5 pt-2 border-t border-slate-50">
                        <div className="flex flex-col">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">机房</span>
                          <span className="text-[10px] text-slate-700 font-bold truncate">{item.location}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">厂商</span>
                          <span className="text-[10px] text-slate-700 font-bold truncate">{item.vendor || '-'}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">资产归属</span>
                          <span className="text-[10px] text-slate-700 font-bold truncate">{item.assetOwner || '-'}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">型号</span>
                          <span className="text-[10px] text-slate-700 font-bold truncate">{item.model}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">来源</span>
                          <span className="text-[10px] text-slate-700 font-bold truncate">{item.source || '-'}</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-[8px] text-slate-400 font-bold uppercase">机架位</span>
                          <span className="text-[10px] text-slate-700 font-mono font-bold truncate">{item.rackPosition || '-'}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-20 text-center">
                    <div className="w-16 h-16 bg-white rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
                      <Server size={28} className="text-slate-200" />
                    </div>
                    <p className="text-xs text-slate-400 font-medium">
                      {inventorySearch || hasActiveFilters ? '未找到符合条件的服务器' : '暂无服务器库存数据'}
                    </p>
                    {hasActiveFilters && (
                      <button onClick={clearAllFilters} className="mt-3 text-[11px] text-emerald-600 font-bold bg-emerald-50 px-3 py-1 rounded-lg">
                        清除筛选条件
                      </button>
                    )}
                  </div>
                )}
              </motion.div>
            ) : (
              /* Generic list view for other categories */
              <motion.div
                key={inventoryCategory}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-2"
              >
                {filteredInventory.length > 0 ? (
                  filteredInventory.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-white rounded-2xl border border-slate-100 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-1.5">
                        <h4 className="text-[12px] font-bold text-slate-800 leading-tight flex-1 mr-2 truncate">
                          {item.name}
                        </h4>
                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className={`text-[9px] px-1.5 py-0.5 rounded-md border font-bold ${statusStyles[item.status]}`}>
                            {item.status}
                          </span>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 pt-2 border-t border-slate-50">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] text-slate-400 font-bold uppercase w-8">SN</span>
                          <span className="text-[10px] text-emerald-600 font-mono font-bold truncate">{item.sn}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] text-slate-400 font-bold uppercase w-8">型号</span>
                          <span className="text-[10px] text-slate-600 font-bold truncate">{item.model}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] text-slate-400 font-bold uppercase w-8">位置</span>
                          <span className="text-[10px] text-slate-600 font-bold truncate">{item.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] text-slate-400 font-bold uppercase w-8">数量</span>
                          <span className="text-[10px] text-slate-600 font-bold">{item.quantity} {item.unit}</span>
                        </div>
                        <div className="col-span-2 flex items-center gap-1.5 mt-0.5">
                          <span className="text-[9px] text-slate-400 font-bold uppercase w-8">更新</span>
                          <span className="text-[9px] text-slate-400 font-mono">{item.updateTime}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="py-20 text-center">
                    <div className="w-16 h-16 bg-white rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
                      <Box size={28} className="text-slate-200" />
                    </div>
                    <p className="text-xs text-slate-400 font-medium">
                      {inventorySearch ? `未找到包含 "${inventorySearch}" 的库存记录` : '暂无库存数据'}
                    </p>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  const ROOM_ENTRY_ORDERS = [
    { id: 'RE001', orderNo: 'RO-20260416-001', room: 'A区机房', personnel: ['张三','李四'], idCards: { '张三': '310101199001011234', '李四': '320102198805062345' } as Record<string, string>, entryTime: '2026-04-16 09:00', exitTime: '', status: '待审核' as const, purpose: '服务器上架', applicant: '张三', signed: { '张三': 'in' as const, '李四': '' as const } },
    { id: 'RE002', orderNo: 'RO-20260416-002', room: 'B区机房', personnel: ['王五'], idCards: { '王五': '110101199203153456' } as Record<string, string>, entryTime: '2026-04-16 10:30', exitTime: '2026-04-16 12:00', status: '已通过' as const, purpose: '网络设备巡检', applicant: '王五', signed: { '王五': 'out' as const } },
    { id: 'RE003', orderNo: 'RO-20260415-003', room: 'C区机房', personnel: ['赵六','孙七','周八'], idCards: { '赵六': '440301199107084567', '孙七': '330102198912125678', '周八': '510101199405016789' } as Record<string, string>, entryTime: '2026-04-15 14:00', exitTime: '', status: '已通过' as const, purpose: '电力维护', applicant: '赵六', signed: { '赵六': 'in' as const, '孙七': 'in' as const, '周八': '' as const } },
    { id: 'RE004', orderNo: 'RO-20260415-004', room: 'A区机房', personnel: ['刘九'], idCards: { '刘九': '500101199608097890' } as Record<string, string>, entryTime: '2026-04-15 08:30', exitTime: '2026-04-15 11:00', status: '已拒绝' as const, purpose: '硬件更换', applicant: '刘九', signed: { '刘九': '' as const } },
    { id: 'RE005', orderNo: 'RO-20260414-005', room: 'B区机房', personnel: ['陈十','吴十一'], idCards: { '陈十': '210101199710108901', '吴十一': '370101199812119012' } as Record<string, string>, entryTime: '2026-04-14 16:00', exitTime: '2026-04-14 18:30', status: '已通过' as const, purpose: '光纤维护', applicant: '陈十', signed: { '陈十': 'out' as const, '吴十一': 'out' as const } },
  ];

  const renderRoomEntryContent = () => {
    const filteredOrders = ROOM_ENTRY_ORDERS.filter(o => {
      const matchName = !roomEntrySearch || o.personnel.some(p => p.includes(roomEntrySearch)) || o.orderNo.includes(roomEntrySearch);
      const matchDate = !roomEntryDate || o.entryTime.startsWith(roomEntryDate);
      return matchName && matchDate;
    });

    const statusColor = (s: string) => s === '待审核' ? 'bg-amber-50 text-amber-600 border-amber-100' : s === '已通过' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-500 border-red-100';

    const selectedOrder = roomEntryDetailId ? ROOM_ENTRY_ORDERS.find(o => o.id === roomEntryDetailId) : null;

    return (
      <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
        {/* Header */}
        <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100 shrink-0">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => {
                if (roomEntryDetailId) { setRoomEntryDetailId(null); }
                else { setShowRoomEntry(false); }
              }}
              className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Key size={20} className="text-teal-500" />
              {roomEntryDetailId ? '入室详情' : '入室工单'}
            </h2>
            <div className="w-8" />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 mt-3 pb-24 custom-scrollbar">
          <AnimatePresence mode="wait">
            {!roomEntryDetailId ? (
              <motion.div key="list" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="space-y-3">
                {/* Search */}
                <div className="bg-white rounded-2xl p-3 border border-slate-100 shadow-sm flex gap-2">
                  <div className="flex-1 relative">
                    <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-300" />
                    <input
                      type="text"
                      placeholder="搜索姓名/工单号"
                      value={roomEntrySearch}
                      onChange={(e) => setRoomEntrySearch(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2 pl-8 pr-3 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all"
                    />
                  </div>
                  <input
                    type="date"
                    value={roomEntryDate}
                    onChange={(e) => setRoomEntryDate(e.target.value)}
                    className="bg-slate-50 border border-slate-100 rounded-xl py-2 px-3 text-[11px] font-medium text-slate-600 focus:bg-white focus:border-emerald-500/30 outline-none transition-all"
                  />
                </div>

                {/* Count */}
                <div className="text-[11px] text-slate-400 font-semibold px-1">
                  共 <span className="text-emerald-600">{filteredOrders.length}</span> 条工单
                </div>

                {/* List */}
                {filteredOrders.map((order) => {
                  const isExpanded = roomEntryExpandedId === order.id;
                  return (
                    <div key={order.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                      {/* Main row - always visible */}
                      <button
                        onClick={() => setRoomEntryExpandedId(isExpanded ? null : order.id)}
                        className="w-full p-3.5 flex items-center gap-3 text-left hover:bg-slate-50/50 transition-all"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1.5">
                            <span className="text-[12px] font-bold text-slate-800 truncate">{order.room}</span>
                            <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-md border ${statusColor(order.status)}`}>{order.status}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User size={10} className="text-slate-300 shrink-0" />
                            <span className="text-[11px] text-slate-500 font-medium truncate">{order.personnel.join('、')}</span>
                          </div>
                        </div>
                        <ChevronRight size={14} className={`text-slate-300 transition-transform shrink-0 ${isExpanded ? 'rotate-90' : ''}`} />
                      </button>

                      {/* Expandable details */}
                      {isExpanded && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="border-t border-slate-50">
                          <div className="px-3.5 py-3 space-y-2 bg-slate-50/30">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-slate-400 font-medium">工单号</span>
                              <span className="text-[11px] text-slate-700 font-semibold font-mono">{order.orderNo}</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-slate-400 font-medium">入室时间</span>
                              <span className="text-[11px] text-slate-700 font-medium">{order.entryTime}</span>
                            </div>
                            {order.exitTime && (
                              <div className="flex items-center justify-between">
                                <span className="text-[10px] text-slate-400 font-medium">出室时间</span>
                                <span className="text-[11px] text-slate-700 font-medium">{order.exitTime}</span>
                              </div>
                            )}
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] text-slate-400 font-medium">入室事由</span>
                              <span className="text-[11px] text-slate-700 font-medium">{order.purpose}</span>
                            </div>
                            <button
                              onClick={() => setRoomEntryDetailId(order.id)}
                              className="w-full mt-1 py-2 bg-emerald-500 text-white text-[11px] font-bold rounded-xl hover:bg-emerald-600 active:scale-[0.98] transition-all shadow-sm shadow-emerald-200"
                            >
                              进入详情 / 签到管理
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </div>
                  );
                })}

                {filteredOrders.length === 0 && (
                  <div className="flex items-center justify-center py-16">
                    <p className="text-[11px] text-slate-300 font-medium">暂无匹配的入室工单</p>
                  </div>
                )}
              </motion.div>
            ) : selectedOrder ? (
              <motion.div key="detail" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }} className="space-y-3">
                {/* Order Info */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[13px] font-bold text-slate-900">{selectedOrder.room}</h4>
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded-md border ${statusColor(selectedOrder.status)}`}>{selectedOrder.status}</span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">工单号</span>
                      <span className="text-[11px] text-slate-700 font-mono font-semibold">{selectedOrder.orderNo}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">入室时间</span>
                      <span className="text-[11px] text-slate-700">{selectedOrder.entryTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-slate-400">入室事由</span>
                      <span className="text-[11px] text-slate-700">{selectedOrder.purpose}</span>
                    </div>
                  </div>
                </div>

                {/* Personnel Sign Management */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5">
                      <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                      入室人员 ({selectedOrder.personnel.length}人)
                    </h4>
                    <button
                      onClick={() => { /* batch sign-in logic */ }}
                      className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg hover:bg-emerald-100 transition-all"
                    >
                      批量签入
                    </button>
                  </div>
                  <div className="space-y-2">
                    {selectedOrder.personnel.map((person) => {
                      const signStatus = selectedOrder.signed[person as keyof typeof selectedOrder.signed];
                      return (
                        <div key={person} className="flex items-center justify-between p-3 bg-slate-50/50 rounded-xl border border-slate-100/50">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center text-white text-[10px] font-bold">
                              {person.slice(-1)}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5">
                                <span className="text-[12px] font-bold text-slate-800">{person}</span>
                                <span className="text-[10px] text-slate-400 font-mono tracking-tight">
                                  {(() => {
                                    const id = selectedOrder.idCards?.[person] || '';
                                    if (!id) return '';
                                    return id.slice(0, 3) + '**********' + id.slice(-4);
                                  })()}
                                </span>
                              </div>
                              <span className={`text-[9px] font-bold ${
                                signStatus === 'in' ? 'text-blue-500' : signStatus === 'out' ? 'text-slate-400' : 'text-slate-300'
                              }`}>
                                {signStatus === 'in' ? '已签入' : signStatus === 'out' ? '已签出' : '未签到'}
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-1.5">
                            {signStatus !== 'in' && (
                              <button className="px-3 py-1.5 bg-blue-500 text-white text-[10px] font-bold rounded-lg hover:bg-blue-600 active:scale-95 transition-all shadow-sm shadow-blue-200">
                                签入
                              </button>
                            )}
                            {signStatus === 'in' && (
                              <button className="px-3 py-1.5 bg-slate-500 text-white text-[10px] font-bold rounded-lg hover:bg-slate-600 active:scale-95 transition-all shadow-sm shadow-slate-200">
                                签出
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Batch Sign Out */}
                <button className="w-full py-3 bg-white text-slate-500 text-[12px] font-bold rounded-2xl border border-slate-100 hover:bg-slate-50 transition-all">
                  批量签出
                </button>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  interface NetPartInfo {
    sn: string;
    room: string;
    category: string;
    plan: string;
    model: string;
    vendor: string;
    container: string;
    assetOwner: string;
    targetDevice: string;
  }

  const [netParts, setNetParts] = useState<NetPartInfo[]>([]);
  const [netPartSnInput, setNetPartSnInput] = useState('');
  const [netPartTargetInput, setNetPartTargetInput] = useState('');
  const [netPartEditIdx, setNetPartEditIdx] = useState<number | null>(null);
  const [netPartExpandedIdx, setNetPartExpandedIdx] = useState<number | null>(null);
  const [netPartEffectTime, setNetPartEffectTime] = useState('');
  const [netPartCcEmail, setNetPartCcEmail] = useState('');
  const [netPartRemark, setNetPartRemark] = useState('');
  const [netPartSubmitTip, setNetPartSubmitTip] = useState(false);
  const [cancelledOrder, setCancelledOrder] = useState<{ id: string; countdown: number } | null>(null);

  // Simulate a cancelled order notification after 40 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setCancelledOrder({ id: 'TEB20240315001', countdown: 10 });
    }, 40000);
    return () => clearTimeout(timer);
  }, []);

  // Countdown timer for cancelled order notification
  useEffect(() => {
    if (!cancelledOrder || cancelledOrder.countdown <= 0) {
      if (cancelledOrder && cancelledOrder.countdown <= 0) setCancelledOrder(null);
      return;
    }
    const interval = setInterval(() => {
      setCancelledOrder(prev => prev ? { ...prev, countdown: prev.countdown - 1 } : null);
    }, 1000);
    return () => clearInterval(interval);
  }, [cancelledOrder]);

  const mockPartLookup = (sn: string): Omit<NetPartInfo, 'targetDevice'> => ({
    sn,
    room: ['A区机房','B区机房','C区机房'][Math.floor(Math.random()*3)],
    category: ['光模块','网线','光纤跳线','电源模块'][Math.floor(Math.random()*4)],
    plan: ['标准套餐','高速套餐','万兆套餐'][Math.floor(Math.random()*3)],
    model: ['SFP-10G-SR','SFP-25G-LR','QSFP28-100G'][Math.floor(Math.random()*3)],
    vendor: ['华为','中兴','锐捷'][Math.floor(Math.random()*3)],
    container: ['Rack-A01','Rack-B03','Rack-C07'][Math.floor(Math.random()*3)],
    assetOwner: ['公有云','私有云','混合云'][Math.floor(Math.random()*3)],
  });

  const handleAddNetPart = () => {
    if (!netPartSnInput.trim()) return;
    const info = mockPartLookup(netPartSnInput.trim());
    setNetParts(prev => [...prev, { ...info, targetDevice: '' }]);
    setNetPartSnInput('');
    setNetPartEditIdx(netParts.length);
  };

  const handleRemoveNetPart = (idx: number) => {
    setNetParts(prev => prev.filter((_, i) => i !== idx));
    if (netPartEditIdx === idx) setNetPartEditIdx(null);
  };

  const handleSetTarget = (idx: number) => {
    if (!netPartTargetInput.trim()) return;
    setNetParts(prev => prev.map((p, i) => i === idx ? { ...p, targetDevice: netPartTargetInput.trim() } : p));
    setNetPartTargetInput('');
    setNetPartEditIdx(null);
  };

  const renderNetPartsContent = () => (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100 shrink-0">
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={() => { setShowNetParts(false); setNetParts([]); setNetPartSnInput(''); setNetPartTargetInput(''); setNetPartEditIdx(null); setNetPartEffectTime(''); setNetPartCcEmail(''); setNetPartRemark(''); }}
            className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Cloud size={20} className="text-purple-500" />
            网络零件上线
          </h2>
          <div className="w-8" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 mt-3 pb-24 custom-scrollbar space-y-3">
        {/* Scene Description */}
        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
          <div className="space-y-1.5">
            <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
              <span className="font-bold">1.</span> 适用公有云交换机上线对端服务器需要上光模块等网络零件场景。
            </p>
            <p className="text-[11px] text-slate-700 leading-relaxed font-medium">
              <span className="font-bold">2.</span> 当前移动端支持零件扫码上线，如果需要用数量操作，请使用电脑Web端处理。
            </p>
          </div>
        </div>

        {/* Input Part SN */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
          <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
            <div className="w-1 h-3 bg-purple-500 rounded-full" />
            输入零件SN
          </h4>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="输入或扫码获取零件SN"
              value={netPartSnInput}
              onChange={(e) => setNetPartSnInput(e.target.value)}
              className="flex-1 bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-purple-500/30 focus:ring-2 focus:ring-purple-500/10 outline-none transition-all"
            />
            <button
              className="px-2.5 bg-slate-50 border border-slate-100 rounded-xl text-slate-400 hover:bg-purple-50 hover:text-purple-500 transition-all"
            >
              <Scan size={16} />
            </button>
            <button
              onClick={handleAddNetPart}
              disabled={!netPartSnInput.trim()}
              className={`px-4 text-[11px] font-bold rounded-xl transition-all ${
                netPartSnInput.trim()
                  ? 'bg-purple-500 text-white hover:bg-purple-600 active:scale-95 shadow-sm shadow-purple-200'
                  : 'bg-slate-100 text-slate-300 cursor-not-allowed'
              }`}
            >
              添加
            </button>
          </div>
        </div>

        {/* Added Parts List */}
        {netParts.length > 0 && (
          <div className="space-y-2">
            <div className="text-[11px] text-slate-400 font-semibold px-1">
              已添加零件 <span className="text-purple-600">{netParts.length}</span> 个
            </div>
            {netParts.map((part, idx) => {
              const isComplete = !!part.targetDevice;
              const isExpanded = netPartExpandedIdx === idx;
              return (
              <div key={idx} className={`bg-white rounded-2xl border shadow-sm overflow-hidden transition-all relative ${isComplete ? 'border-emerald-200' : 'border-slate-100'}`}>
                {/* Delete button - top right corner */}
                <button
                  onClick={() => handleRemoveNetPart(idx)}
                  className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-slate-100/80 text-slate-400 flex items-center justify-center hover:bg-red-100 hover:text-red-500 transition-all z-10"
                >
                  <X size={10} />
                </button>
                {/* Summary row - always visible */}
                <div className="p-3.5 pr-8">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      {isComplete && <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />}
                      <span className="text-[12px] font-bold text-slate-800 font-mono truncate">{part.sn}</span>
                      <span className="text-[10px] text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded shrink-0">{part.category}</span>
                      {isComplete && <span className="text-[10px] text-emerald-600 font-mono font-bold truncate">→ {part.targetDevice}</span>}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0 ml-2">
                      {isComplete && !isExpanded && <span className="text-[9px] text-emerald-500 font-bold bg-emerald-50 px-1.5 py-0.5 rounded-md">已就绪</span>}
                      <button
                        onClick={() => setNetPartExpandedIdx(isExpanded ? null : idx)}
                        className="w-6 h-6 rounded-lg bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-slate-100 transition-all"
                      >
                        <ChevronRight size={12} className={`transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Expanded detail */}
                {isExpanded && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="border-t border-slate-50">
                    <div className="px-3.5 py-3">
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                        <div className="flex justify-between"><span className="text-[10px] text-slate-400">机房</span><span className="text-[10px] text-slate-700 font-medium">{part.room}</span></div>
                        <div className="flex justify-between"><span className="text-[10px] text-slate-400">种类</span><span className="text-[10px] text-slate-700 font-medium">{part.category}</span></div>
                        <div className="flex justify-between"><span className="text-[10px] text-slate-400">套餐</span><span className="text-[10px] text-slate-700 font-medium">{part.plan}</span></div>
                        <div className="flex justify-between"><span className="text-[10px] text-slate-400">型号</span><span className="text-[10px] text-slate-700 font-medium">{part.model}</span></div>
                        <div className="flex justify-between"><span className="text-[10px] text-slate-400">厂商</span><span className="text-[10px] text-slate-700 font-medium">{part.vendor}</span></div>
                        <div className="flex justify-between"><span className="text-[10px] text-slate-400">资源容器</span><span className="text-[10px] text-slate-700 font-medium">{part.container}</span></div>
                        <div className="flex justify-between col-span-2"><span className="text-[10px] text-slate-400">资产归属</span><span className="text-[10px] text-slate-700 font-medium">{part.assetOwner}</span></div>
                      </div>
                    </div>

                    {/* Target Device */}
                    <div className="border-t border-slate-50 px-3.5 py-3 bg-slate-50/30">
                      {part.targetDevice ? (
                        <div className="flex items-center justify-between">
                          <div>
                            <span className="text-[10px] text-slate-400">目标设备</span>
                            <span className="text-[11px] text-emerald-700 font-bold font-mono ml-2">{part.targetDevice}</span>
                          </div>
                          <button
                            onClick={() => { setNetPartEditIdx(idx); setNetPartTargetInput(part.targetDevice); setNetParts(prev => prev.map((p,i)=> i===idx ? {...p, targetDevice:''} : p)); }}
                            className="text-[10px] text-purple-500 font-bold hover:text-purple-600"
                          >
                            修改
                          </button>
                        </div>
                      ) : netPartEditIdx === idx ? (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="输入或扫码获取目标设备SN"
                            value={netPartTargetInput}
                            onChange={(e) => setNetPartTargetInput(e.target.value)}
                            className="flex-1 bg-white border border-slate-100 rounded-lg py-2 px-3 text-[11px] font-medium text-slate-900 placeholder:text-slate-300 focus:border-purple-500/30 focus:ring-2 focus:ring-purple-500/10 outline-none transition-all"
                          />
                          <button className="px-2 bg-white border border-slate-100 rounded-lg text-slate-400 hover:bg-purple-50 hover:text-purple-500 transition-all">
                            <Scan size={14} />
                          </button>
                          <button
                            onClick={() => handleSetTarget(idx)}
                            disabled={!netPartTargetInput.trim()}
                            className={`px-3 text-[10px] font-bold rounded-lg transition-all ${
                              netPartTargetInput.trim() ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                            }`}
                          >
                            确认
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => { setNetPartEditIdx(idx); setNetPartTargetInput(''); }}
                          className="w-full py-2 border border-dashed border-orange-300 rounded-lg text-[11px] text-orange-500 font-bold hover:border-orange-400 hover:bg-orange-50 transition-all animate-pulse"
                        >
                          + 请输入目标设备SN
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Not expanded & not complete: show target input inline */}
                {!isExpanded && !isComplete && (
                  <div className="border-t border-slate-50 px-3.5 py-3 bg-slate-50/30">
                    {netPartEditIdx === idx ? (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder="输入或扫码获取目标设备SN"
                          value={netPartTargetInput}
                          onChange={(e) => setNetPartTargetInput(e.target.value)}
                          className="flex-1 bg-white border border-slate-100 rounded-lg py-2 px-3 text-[11px] font-medium text-slate-900 placeholder:text-slate-300 focus:border-purple-500/30 focus:ring-2 focus:ring-purple-500/10 outline-none transition-all"
                        />
                        <button className="px-2 bg-white border border-slate-100 rounded-lg text-slate-400 hover:bg-purple-50 hover:text-purple-500 transition-all">
                          <Scan size={14} />
                        </button>
                        <button
                          onClick={() => handleSetTarget(idx)}
                          disabled={!netPartTargetInput.trim()}
                          className={`px-3 text-[10px] font-bold rounded-lg transition-all ${
                            netPartTargetInput.trim() ? 'bg-emerald-500 text-white hover:bg-emerald-600' : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                          }`}
                        >
                          确认
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setNetPartEditIdx(idx); setNetPartTargetInput(''); }}
                        className="w-full py-2 border border-dashed border-orange-300 rounded-lg text-[11px] text-orange-500 font-bold hover:border-orange-400 hover:bg-orange-50 transition-all animate-pulse"
                      >
                        + 请输入目标设备SN
                      </button>
                    )}
                  </div>
                )}
              </div>
              );
            })}
          </div>
        )}

        {/* Supplementary Info */}
        <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm space-y-3">
          <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5">
            <div className="w-1 h-3 bg-purple-500 rounded-full" />
            补充信息
          </h4>
          <div>
            <label className="text-[10px] text-slate-400 font-semibold block mb-1">期望生效时间</label>
            <input
              type="datetime-local"
              value={netPartEffectTime}
              onChange={(e) => setNetPartEffectTime(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-[11px] font-medium text-slate-600 focus:bg-white focus:border-purple-500/30 outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-400 font-semibold block mb-1">抄送邮件</label>
            <input
              type="email"
              placeholder="请输入抄送邮箱"
              value={netPartCcEmail}
              onChange={(e) => setNetPartCcEmail(e.target.value)}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-purple-500/30 outline-none transition-all"
            />
          </div>
          <div>
            <label className="text-[10px] text-slate-400 font-semibold block mb-1">备注</label>
            <textarea
              placeholder="请输入备注信息"
              value={netPartRemark}
              onChange={(e) => setNetPartRemark(e.target.value)}
              rows={3}
              className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-purple-500/30 outline-none transition-all resize-none"
            />
          </div>
        </div>

        {/* Submit */}
        {netPartSubmitTip && (
          <div className="bg-red-50 rounded-xl p-3 border border-red-100 flex items-center gap-2">
            <Info size={14} className="text-red-500 shrink-0" />
            <p className="text-[11px] text-red-600 font-medium">信息未补充完整，请检查后提交。</p>
          </div>
        )}
        <button
          onClick={() => {
            if (netParts.length === 0 || netParts.some(p => !p.targetDevice)) {
              setNetPartSubmitTip(true);
              setTimeout(() => setNetPartSubmitTip(false), 3000);
            }
          }}
          className={`w-full py-3.5 text-[13px] font-bold rounded-2xl transition-all shadow-sm ${
            netParts.length > 0 && netParts.every(p => p.targetDevice)
              ? 'bg-emerald-500 text-white shadow-emerald-200 hover:bg-emerald-600 active:scale-[0.98]'
              : 'bg-slate-200 text-slate-400'
          }`}
        >
          提交发起
        </button>
      </div>
    </div>
  );

  const renderOfflineCheckContent = () => (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100 shrink-0">
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={() => setShowOfflineCheck(false)}
            className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ClipboardCheck size={20} className="text-cyan-500" />
            线下盘点
          </h2>
          <div className="w-8" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 mt-3 pb-24 custom-scrollbar">
        {/* Instructions */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-4">
          <h3 className="text-[13px] font-bold text-slate-900 mb-2.5">操作说明：</h3>
          <p className="text-[11px] text-slate-500 leading-relaxed mb-2">
            您需要将盘点的每一件配件都单独拍摄照片，照片要求如下：
          </p>
          <div className="space-y-1.5 pl-1">
            {[
              '拍摄配件时,配件与手机水平,保证照片无歪斜；',
              '拍摄时保证光照充足且清晰,字迹可辨认；',
              '配件有码标签拍摄全,无遮漏；',
              '需要注意拍照的SN或者Model应该为原厂SN，如果有第三方标签信息请遮盖。'
            ].map((tip, idx) => (
              <div key={idx} className="flex items-start gap-2">
                <span className="text-[11px] font-bold text-slate-400 shrink-0">{idx + 1}、</span>
                <span className="text-[11px] text-slate-500 leading-relaxed">{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <button className="w-full flex items-center gap-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:bg-slate-50 active:scale-[0.98] transition-all">
            <div className="w-11 h-11 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center shrink-0">
              <Camera size={22} />
            </div>
            <span className="text-[14px] font-bold text-cyan-600">识别Model</span>
          </button>
          <button className="w-full flex items-center gap-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 hover:bg-slate-50 active:scale-[0.98] transition-all">
            <div className="w-11 h-11 bg-cyan-50 text-cyan-600 rounded-xl flex items-center justify-center shrink-0">
              <ClipboardCheck size={22} />
            </div>
            <span className="text-[14px] font-bold text-cyan-600">开始盘点</span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderDetectionToolsContent = () => {
    const detectionItems = [
      { id: 'switchCheck' as const, name: '交换机线序检测', icon: ArrowRightLeft, color: 'text-blue-600', bg: 'bg-blue-50', desc: '检查上联链接是否准确' },
      { id: 'deviceCheck' as const, name: '设备检测', icon: Monitor, color: 'text-emerald-600', bg: 'bg-emerald-50', desc: '检测设备运行状态' },
      { id: 'wireCheck' as const, name: '线序检测', icon: Activity, color: 'text-amber-600', bg: 'bg-amber-50', desc: '检查线缆连接顺序' },
      { id: 'ipQuery' as const, name: 'IP掩码网关查询', icon: Search, color: 'text-purple-600', bg: 'bg-purple-50', desc: '查询IP、子网掩码、网关信息' },
    ];

    return (
      <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
        {/* Header */}
        <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100 shrink-0">
          <div className="flex items-center justify-between mb-2">
            <button 
              onClick={() => {
                if (detectionToolView !== 'menu') {
                  setDetectionToolView('menu');
                  setSwitchCheckProjectId('');
                } else {
                  setShowDetectionTools(false);
                }
              }}
              className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Activity size={20} className="text-emerald-500" />
              {detectionToolView === 'menu' ? '检测工具' :
               detectionToolView === 'switchCheck' ? '交换机线序检测' :
               detectionToolView === 'deviceCheck' ? '设备检测' :
               detectionToolView === 'wireCheck' ? '线序检测' : 'IP掩码网关查询'}
            </h2>
            <div className="w-8" />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 mt-3 pb-24 custom-scrollbar">
          <AnimatePresence mode="wait">
            {detectionToolView === 'menu' ? (
              <motion.div
                key="menu"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
              >
                <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                  {detectionItems.map((item, idx) => (
                    <motion.button
                      key={item.id}
                      whileTap={{ scale: 0.99 }}
                      onClick={() => {
                        setDetectionToolView(item.id);
                        if (item.id === 'deviceCheck') { setDeviceCheckType(''); setDeviceCheckInput(''); setDeviceCheckResult(null); }
                      }}
                      className={`w-full px-4 py-3 flex items-center gap-3 group hover:bg-slate-50 transition-all ${idx < detectionItems.length - 1 ? 'border-b border-slate-50' : ''}`}
                    >
                      <div className={`w-8 h-8 ${item.bg} ${item.color} rounded-lg flex items-center justify-center shrink-0`}>
                        <item.icon size={16} />
                      </div>
                      <span className="flex-1 text-left text-[12px] font-semibold text-slate-700">{item.name}</span>
                      <ChevronRight size={14} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : detectionToolView === 'switchCheck' ? (
              <motion.div
                key="switchCheck"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                {/* Tip */}
                <div className="bg-blue-50 rounded-2xl p-3 border border-blue-100">
                  <div className="flex items-start gap-2">
                    <Info size={14} className="text-blue-500 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-blue-700 leading-relaxed font-medium">
                      交换机线序检查用于交换机并网前，快速检查上联链接是否准确。请联系和您合作的网络工程师获取网络交付平台项目ID。
                    </p>
                  </div>
                </div>

                {/* Input */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                    输入项目ID
                  </h4>
                  <input
                    type="text"
                    placeholder="请输入项目ID"
                    value={switchCheckProjectId}
                    onChange={(e) => setSwitchCheckProjectId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all"
                  />
                  <div className="mt-2.5 space-y-1">
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      <span className="text-slate-500 font-semibold">1.</span> 线上项目：网络运维平台 → 交付模块 → 项目管理 → ID
                    </p>
                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      <span className="text-slate-500 font-semibold">2.</span> 线下布线表：网络运维平台 → 交付模块 → 网络验证工具 → 上传布线表验证 → ID
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    onClick={() => {
                      setDetectionToolView('menu');
                      setSwitchCheckProjectId('');
                    }}
                    className="py-3 bg-white text-slate-500 text-[12px] font-bold rounded-2xl border border-slate-100 hover:bg-slate-50 transition-all"
                  >
                    取消
                  </button>
                  <button
                    disabled={!switchCheckProjectId.trim()}
                    className={`py-3 text-[12px] font-bold rounded-2xl transition-all shadow-sm flex items-center justify-center gap-1 ${
                      switchCheckProjectId.trim()
                        ? 'bg-emerald-500 text-white shadow-emerald-200 hover:bg-emerald-600 active:scale-95'
                        : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                    }`}
                  >
                    下一步：选择交换机
                    <ChevronRight size={14} />
                  </button>
                </div>
              </motion.div>
            ) : detectionToolView === 'deviceCheck' ? (
              <motion.div
                key="deviceCheck"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                {/* 检测项目 */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                    检测项目
                  </h4>
                  <div className="relative">
                    <select
                      value={deviceCheckType}
                      onChange={(e) => { setDeviceCheckType(e.target.value); setDeviceCheckResult(null); }}
                      className="w-full appearance-none bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 pr-10 text-[12px] font-medium text-slate-900 focus:bg-white focus:border-emerald-500/30 focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all"
                    >
                      <option value="">请选择检测项目</option>
                      <option value="hardware">硬件检测</option>
                      <option value="network">网络检测</option>
                      <option value="power">电源检测</option>
                      <option value="disk">磁盘检测</option>
                    </select>
                    <ChevronRight size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300 rotate-90 pointer-events-none" />
                  </div>
                </div>

                {/* 检测数据 */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                    检测数据
                  </h4>
                  <input
                    type="text"
                    placeholder={deviceCheckType === 'network' ? '网络检测请输入IP' : '硬件检测请输入设备SN'}
                    value={deviceCheckInput}
                    onChange={(e) => setDeviceCheckInput(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-emerald-500/30 focus:ring-2 focus:ring-emerald-500/10 outline-none transition-all"
                  />
                </div>

                {/* 开始检测按钮 */}
                <button
                  disabled={!deviceCheckType || !deviceCheckInput.trim()}
                  onClick={() => setDeviceCheckResult(`检测完成：${deviceCheckType === 'network' ? 'IP ' + deviceCheckInput : 'SN ' + deviceCheckInput} 状态正常`)}
                  className={`w-full py-3 text-[12px] font-bold rounded-2xl transition-all shadow-sm ${
                    deviceCheckType && deviceCheckInput.trim()
                      ? 'bg-emerald-500 text-white shadow-emerald-200 hover:bg-emerald-600 active:scale-[0.98]'
                      : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                  }`}
                >
                  开始检测
                </button>

                {/* 检测结果 */}
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-emerald-500 rounded-full" />
                    检测结果
                  </h4>
                  {deviceCheckResult ? (
                    <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={14} className="text-emerald-500 shrink-0" />
                        <p className="text-[11px] text-emerald-700 font-medium">{deviceCheckResult}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-center">
                      <p className="text-[11px] text-slate-300 font-medium">暂无检测结果，请选择检测项目并输入检测数据后发起检测</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : detectionToolView === 'wireCheck' ? (
              <motion.div
                key="wireCheck"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-amber-500 rounded-full" />
                    输入服务器SN
                  </h4>
                  <textarea
                    placeholder="请输入服务器SN，多个请换行分割"
                    value={wireCheckInput}
                    onChange={(e) => setWireCheckInput(e.target.value)}
                    rows={5}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-amber-500/30 focus:ring-2 focus:ring-amber-500/10 outline-none transition-all resize-none"
                  />
                </div>
                <button
                  disabled={!wireCheckInput.trim()}
                  onClick={() => {
                    const sns = wireCheckInput.trim().split('\n').filter(s => s.trim());
                    setWireCheckResult(sns.map(sn => `SN: ${sn.trim()} — 线序检测正常，端口匹配正确`));
                  }}
                  className={`w-full py-3 text-[12px] font-bold rounded-2xl transition-all shadow-sm ${
                    wireCheckInput.trim()
                      ? 'bg-amber-500 text-white shadow-amber-200 hover:bg-amber-600 active:scale-[0.98]'
                      : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                  }`}
                >
                  查询
                </button>
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-amber-500 rounded-full" />
                    检测结果
                  </h4>
                  {wireCheckResult ? (
                    <div className="space-y-2">
                      {wireCheckResult.map((r, i) => (
                        <div key={i} className="bg-amber-50 rounded-xl p-3 border border-amber-100 flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-amber-500 shrink-0" />
                          <p className="text-[11px] text-amber-700 font-medium">{r}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-center">
                      <p className="text-[11px] text-slate-300 font-medium">暂无检测结果，请输入服务器SN后点击查询</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : detectionToolView === 'ipQuery' ? (
              <motion.div
                key="ipQuery"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-3"
              >
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-purple-500 rounded-full" />
                    输入IP
                  </h4>
                  <textarea
                    placeholder="请输入IP，多个IP请换行分割"
                    value={ipCheckInput}
                    onChange={(e) => setIpCheckInput(e.target.value)}
                    rows={5}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 px-4 text-[12px] font-medium text-slate-900 placeholder:text-slate-300 focus:bg-white focus:border-purple-500/30 focus:ring-2 focus:ring-purple-500/10 outline-none transition-all resize-none"
                  />
                </div>
                <button
                  disabled={!ipCheckInput.trim()}
                  onClick={() => {
                    const ips = ipCheckInput.trim().split('\n').filter(s => s.trim());
                    setIpCheckResult(ips.map(ip => `IP: ${ip.trim()} — 子网掩码: 255.255.255.0 — 网关: ${ip.trim().split('.').slice(0,3).join('.')}.1 — 状态: 可达`));
                  }}
                  className={`w-full py-3 text-[12px] font-bold rounded-2xl transition-all shadow-sm ${
                    ipCheckInput.trim()
                      ? 'bg-purple-500 text-white shadow-purple-200 hover:bg-purple-600 active:scale-[0.98]'
                      : 'bg-slate-100 text-slate-300 cursor-not-allowed'
                  }`}
                >
                  查询
                </button>
                <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                  <h4 className="text-[12px] font-bold text-slate-900 flex items-center gap-1.5 mb-3">
                    <div className="w-1 h-3 bg-purple-500 rounded-full" />
                    检测结果
                  </h4>
                  {ipCheckResult ? (
                    <div className="space-y-2">
                      {ipCheckResult.map((r, i) => (
                        <div key={i} className="bg-purple-50 rounded-xl p-3 border border-purple-100 flex items-start gap-2">
                          <CheckCircle2 size={14} className="text-purple-500 shrink-0 mt-0.5" />
                          <p className="text-[11px] text-purple-700 font-medium leading-relaxed">{r}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-50 rounded-xl p-4 flex items-center justify-center">
                      <p className="text-[11px] text-slate-300 font-medium">暂无检测结果，请输入IP后点击查询</p>
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="fallback"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="flex items-center justify-center py-20"
              >
                <div className="text-center">
                  <div className="w-16 h-16 bg-white rounded-3xl shadow-sm border border-slate-100 flex items-center justify-center mx-auto mb-4">
                    <Activity size={28} className="text-slate-200" />
                  </div>
                  <p className="text-xs text-slate-400 font-medium">功能开发中...</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  };

  const CHECK_IN_RECORDS = [
    { id: 1, date: '2026-04-16', shift: '白班', status: '正常' as const, clockIn: '07:55', clockOut: '', location: 'A区机房入口' },
    { id: 2, date: '2026-04-15', shift: '夜班', status: '正常' as const, clockIn: '19:58', clockOut: '08:03', location: 'B区机房入口' },
    { id: 3, date: '2026-04-14', shift: '白班', status: '异常' as const, clockIn: '08:12', clockOut: '20:05', location: 'A区机房入口' },
    { id: 4, date: '2026-04-13', shift: '白班', status: '正常' as const, clockIn: '07:50', clockOut: '20:10', location: 'C区机房入口' },
    { id: 5, date: '2026-04-12', shift: '夜班', status: '正常' as const, clockIn: '19:55', clockOut: '08:01', location: 'B区机房入口' },
    { id: 6, date: '2026-04-11', shift: '白班', status: '异常' as const, clockIn: '08:20', clockOut: '20:00', location: 'A区机房入口' },
    { id: 7, date: '2026-04-10', shift: '夜班', status: '正常' as const, clockIn: '19:50', clockOut: '08:05', location: 'C区机房入口' },
    { id: 8, date: '2026-04-09', shift: '白班', status: '正常' as const, clockIn: '07:48', clockOut: '20:02', location: 'A区机房入口' },
    { id: 9, date: '2026-03-28', shift: '白班', status: '正常' as const, clockIn: '07:52', clockOut: '20:00', location: 'A区机房入口' },
    { id: 10, date: '2026-03-15', shift: '夜班', status: '正常' as const, clockIn: '19:55', clockOut: '08:02', location: 'B区机房入口' },
    { id: 11, date: '2026-02-20', shift: '白班', status: '异常' as const, clockIn: '08:15', clockOut: '20:05', location: 'C区机房入口' },
  ];

  const renderLoginDevicesContent = () => {
    const loginDevices = [
      { id: 1, name: 'iPhone 15 Pro', type: 'mobile', os: 'iOS 18.2', ip: '192.168.1.105', location: '北京市朝阳区', lastActive: '当前在线', isCurrent: true, loginTime: '2026-04-16 08:12' },
      { id: 2, name: 'MacBook Pro 14"', type: 'desktop', os: 'macOS 15.3', ip: '10.20.30.45', location: '北京市朝阳区', lastActive: '2小时前', isCurrent: false, loginTime: '2026-04-16 06:30' },
      { id: 3, name: 'Windows 工作站', type: 'desktop', os: 'Windows 11', ip: '10.20.30.88', location: '北京市海淀区', lastActive: '昨天 17:45', isCurrent: false, loginTime: '2026-04-15 09:00' },
      { id: 4, name: 'iPad Air', type: 'tablet', os: 'iPadOS 18.2', ip: '192.168.1.112', location: '北京市朝阳区', lastActive: '3天前', isCurrent: false, loginTime: '2026-04-13 20:15' },
    ];
    return (
      <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
        <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100 shrink-0">
          <div className="flex items-center justify-between mb-2">
            <button
              onClick={() => setShowLoginDevices(false)}
              className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
            >
              <ChevronLeft size={18} />
            </button>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Smartphone size={20} className="text-blue-500" />
              登录设备
            </h2>
            <div className="w-8" />
          </div>

        </div>
        <div className="flex-1 overflow-y-auto px-4 mt-3 pb-24 custom-scrollbar space-y-2.5">
          {loginDevices.map((device) => (
            <div key={device.id} className={`bg-white rounded-2xl border shadow-sm p-4 ${
              device.isCurrent ? 'border-emerald-200 ring-1 ring-emerald-100' : 'border-slate-100'
            }`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                  device.type === 'mobile' ? 'bg-blue-50 text-blue-500' :
                  device.type === 'tablet' ? 'bg-purple-50 text-purple-500' :
                  'bg-slate-100 text-slate-500'
                }`}>
                  {device.type === 'mobile' ? <Smartphone size={20} /> :
                   device.type === 'tablet' ? <Smartphone size={20} /> :
                   <Laptop size={20} />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h4 className="text-[12px] font-bold text-slate-800 truncate">{device.name}</h4>
                    {device.isCurrent && (
                      <span className="text-[8px] font-bold bg-emerald-500 text-white px-1.5 py-0.5 rounded-md shrink-0">当前</span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 mt-0.5">{device.os}</p>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-2 pt-2 border-t border-slate-50">
                    <div className="flex items-center gap-1">
                      <span className="text-[9px] text-slate-300 font-bold">IP</span>
                      <span className="text-[10px] text-slate-500 font-mono">{device.ip}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={9} className="text-slate-300" />
                      <span className="text-[10px] text-slate-500">{device.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={9} className="text-slate-300" />
                      <span className="text-[10px] text-slate-500">{device.loginTime}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Activity size={9} className={device.isCurrent ? 'text-emerald-400' : 'text-slate-300'} />
                      <span className={`text-[10px] font-medium ${device.isCurrent ? 'text-emerald-500' : 'text-slate-400'}`}>{device.lastActive}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
          <p className="text-center text-[10px] text-slate-300 mt-3 pb-2">仅显示近30天内登录的设备</p>
        </div>
      </div>
    );
  };

  const renderCheckInRecordsContent = () => (
    <div className="flex-1 flex flex-col bg-slate-50 overflow-hidden">
      {/* Header */}
      <div className="bg-white px-5 pt-10 pb-4 rounded-b-[32px] shadow-sm border-b border-slate-100 shrink-0">
        <div className="flex items-center justify-between mb-2">
          <button
            onClick={() => setShowCheckInRecords(false)}
            className="w-8 h-8 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
          >
            <ChevronLeft size={18} />
          </button>
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <ClipboardCheck size={20} className="text-amber-500" />
            签到记录
          </h2>
          <div className="w-8" />
        </div>
        {/* Stats summary */}
        <div className="flex gap-3 mt-3">
          <div className="flex-1 bg-emerald-50 rounded-xl p-2.5 text-center border border-emerald-100">
            <p className="text-[18px] font-bold text-emerald-600">{CHECK_IN_RECORDS.filter(r => r.status === '正常').length}</p>
            <p className="text-[10px] text-emerald-500 font-medium">正常</p>
          </div>
          <div className="flex-1 bg-red-50 rounded-xl p-2.5 text-center border border-red-100">
            <p className="text-[18px] font-bold text-red-500">{CHECK_IN_RECORDS.filter(r => r.status === '异常').length}</p>
            <p className="text-[10px] text-red-400 font-medium">异常</p>
          </div>
          <div className="flex-1 bg-slate-50 rounded-xl p-2.5 text-center border border-slate-100">
            <p className="text-[18px] font-bold text-slate-700">{CHECK_IN_RECORDS.length}</p>
            <p className="text-[10px] text-slate-400 font-medium">总记录</p>
          </div>
        </div>
      </div>

      {/* Records List */}
      <div className="flex-1 overflow-y-auto px-4 mt-3 pb-24 custom-scrollbar space-y-2">
        {/* Date Filter - Dropdown */}
        <div className="relative mb-1">
          <button
            onClick={() => setShowCheckInDatePicker(!showCheckInDatePicker)}
            className="flex items-center gap-2 px-3 py-2 bg-white rounded-xl border border-slate-100 shadow-sm hover:bg-slate-50 transition-all w-full justify-between"
          >
            <div className="flex items-center gap-2">
              <Calendar size={13} className="text-amber-500" />
              <span className="text-[11px] font-bold text-slate-700">
                {checkInDateFilter === 'all' ? '全部时间' : `${checkInDateFilter.split('-')[0]}年${parseInt(checkInDateFilter.split('-')[1])}月`}
              </span>
            </div>
            <ChevronRight size={13} className={`text-slate-300 transition-transform ${showCheckInDatePicker ? 'rotate-90' : ''}`} />
          </button>
          <AnimatePresence>
            {showCheckInDatePicker && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="absolute top-full left-0 right-0 mt-1 bg-white rounded-xl border border-slate-100 shadow-lg z-30 overflow-hidden"
              >
                {[
                  { key: 'all', label: '全部时间' },
                  { key: '2026-04', label: '2026年 4月' },
                  { key: '2026-03', label: '2026年 3月' },
                  { key: '2026-02', label: '2026年 2月' },
                  { key: '2026-01', label: '2026年 1月' },
                  { key: '2025-12', label: '2025年 12月' },
                ].map((opt, idx, arr) => (
                  <button
                    key={opt.key}
                    onClick={() => { setCheckInDateFilter(opt.key); setShowCheckInDatePicker(false); }}
                    className={`w-full px-4 py-2.5 text-left text-[11px] font-medium transition-all flex items-center justify-between ${
                      idx < arr.length - 1 ? 'border-b border-slate-50' : ''
                    } ${
                      checkInDateFilter === opt.key
                        ? 'bg-amber-50 text-amber-600 font-bold'
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {opt.label}
                    {checkInDateFilter === opt.key && <CheckCircle2 size={13} className="text-amber-500" />}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {(() => {
          const filteredRecords = CHECK_IN_RECORDS.filter((record) => {
            if (checkInDateFilter === 'all') return true;
            return record.date.startsWith(checkInDateFilter);
          });
          if (filteredRecords.length === 0) {
            return (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <ClipboardCheck size={24} className="text-slate-300" />
                </div>
                <p className="text-[12px] text-slate-400">该时间范围暂无签到记录</p>
              </div>
            );
          }
          return filteredRecords.map((record) => {
          const isExpanded = checkInExpandedId === record.id;
          return (
          <div key={record.id} className={`bg-white rounded-2xl border shadow-sm overflow-hidden ${
            record.status === '异常' ? 'border-red-100' : 'border-slate-100'
          }`}>
            {/* Summary row - always visible */}
            <button
              onClick={() => setCheckInExpandedId(isExpanded ? null : record.id)}
              className="w-full p-3.5 flex items-center justify-between text-left hover:bg-slate-50/50 transition-all"
            >
              <div className="flex items-center gap-2">
                <span className="text-[13px] font-bold text-slate-800">{record.date}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                  record.shift === '白班' ? 'bg-amber-50 text-amber-600' : 'bg-indigo-50 text-indigo-600'
                }`}>
                  {record.shift === '白班' ? '☀️ ' : '🌙 '}{record.shift}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                  record.status === '正常' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-red-50 text-red-500 border-red-100'
                }`}>
                  {record.status}
                </span>
                <ChevronRight size={14} className={`text-slate-300 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
              </div>
            </button>

            {/* Expanded detail */}
            {isExpanded && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="border-t border-slate-50">
                <div className="px-3.5 pb-3.5 pt-2.5">
                  <div className="grid grid-cols-2 gap-2 mb-2">
                    <div className="bg-slate-50/50 rounded-xl p-2.5">
                      <p className="text-[9px] text-slate-400 font-medium mb-0.5">上班打卡</p>
                      <p className={`text-[15px] font-bold font-mono ${
                        record.status === '异常' && record.shift === '白班' && record.clockIn > '08:00' ? 'text-red-500' : 'text-slate-800'
                      }`}>{record.clockIn}</p>
                    </div>
                    <div className="bg-slate-50/50 rounded-xl p-2.5">
                      <p className="text-[9px] text-slate-400 font-medium mb-0.5">下班打卡</p>
                      <p className="text-[15px] font-bold font-mono text-slate-800">{record.clockOut || <span className="text-slate-300">未打卡</span>}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={11} className="text-slate-300 shrink-0" />
                    <span className="text-[10px] text-slate-400 font-medium">{record.location}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
          );
          });
        })()}
      </div>
    </div>
  );

  const renderProfileContent = () => (
    <div className="flex-1 flex flex-col bg-slate-50">
      {/* Profile Header */}
      <div className="bg-white px-6 pt-12 pb-8 rounded-b-[40px] shadow-sm border-b border-slate-100">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-xl">
            <User size={32} />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">刘丽娟</h2>
              <span className="text-[10px] bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-bold">核心架构组</span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">高级系统工程师</p>
            <p className="text-[11px] text-slate-500 mt-1 font-medium flex items-center gap-1">
              <span className="text-slate-300">负责机房：</span>
              庆阳移动01、天津逸仙园
            </p>
            <div className="mt-3 pt-3 border-t border-slate-50 flex items-center gap-4">
              <div>
                <p className="text-[9px] text-slate-300 uppercase tracking-wider font-bold">登录账号</p>
                <p className="text-[11px] text-slate-600 font-mono font-medium">admin_zhang</p>
              </div>
              <div className="w-px h-6 bg-slate-100" />
              <div>
                <p className="text-[9px] text-slate-300 uppercase tracking-wider font-bold">工号</p>
                <p className="text-[11px] text-slate-600 font-mono font-medium">9527</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Menu */}
      <div className="px-5 mt-8 space-y-4">
        <div className="bg-white rounded-3xl p-2 shadow-sm border border-slate-100 divide-y divide-slate-50">
          <button onClick={() => setShowLoginDevices(true)} className="w-full flex items-center justify-between p-4 group active:bg-slate-50 transition-colors rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <Smartphone size={18} />
              </div>
              <span className="text-xs font-semibold text-slate-700">登录设备</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-400">4台设备</span>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
            </div>
          </button>

          <button onClick={() => setShowCheckInRecords(true)} className="w-full flex items-center justify-between p-4 group active:bg-slate-50 transition-colors rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                <ClipboardCheck size={18} />
              </div>
              <span className="text-xs font-semibold text-slate-700">签到记录</span>
            </div>
            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
          </button>

          <button 
            onClick={() => setShowScanSettings(true)}
            className="w-full flex items-center justify-between p-4 group active:bg-slate-50 transition-colors rounded-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
                <Scan size={18} />
              </div>
              <span className="text-xs font-semibold text-slate-700">扫码设置</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-slate-400">{scanMode === 'pda' ? 'PDA顶部扫码' : '摄像头扫码'}</span>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
            </div>
          </button>

          <div className="w-full flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-slate-50 text-slate-400 rounded-xl flex items-center justify-center">
                <Info size={18} />
              </div>
              <span className="text-xs font-semibold text-slate-700">版本信息</span>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">v2.4.0-release</span>
          </div>

          <button className="w-full flex items-center justify-between p-4 group active:bg-slate-50 transition-colors rounded-2xl">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                <RefreshCw size={18} />
              </div>
              <span className="text-xs font-semibold text-slate-700">检查更新</span>
            </div>
            <ChevronRight size={16} className="text-slate-300 group-hover:text-slate-400 transition-colors" />
          </button>
        </div>

        <button 
          onClick={onLogout}
          className="w-full bg-white rounded-3xl p-4 shadow-sm border border-slate-100 flex items-center justify-center gap-2 text-rose-500 hover:bg-rose-50 active:scale-[0.98] transition-all"
        >
          <LogOut size={18} />
          <span className="text-xs font-bold">退出登录</span>
        </button>
      </div>

      {/* Scan Settings Drawer */}
      <AnimatePresence>
        {showScanSettings && (
          <div className="absolute inset-0 z-50 flex justify-end">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowScanSettings(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="h-full w-[200px] bg-white rounded-l-[32px] p-5 pt-14 relative z-10 shadow-2xl flex flex-col"
            >
              <button 
                onClick={() => setShowScanSettings(false)}
                className="absolute left-5 top-8 w-7 h-7 bg-slate-50 text-slate-400 rounded-lg flex items-center justify-center hover:bg-emerald-50 hover:text-emerald-500 transition-all"
              >
                <ChevronRight size={16} />
              </button>

              <div className="flex-1 overflow-y-auto no-scrollbar space-y-5 mt-2">
                <div>
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 px-1">扫码设备设置</h5>
                  <div className="space-y-2">
                    {[
                      { id: 'pda', label: 'PDA顶部扫码', icon: Smartphone, desc: 'PDA专用激光头' },
                      { id: 'camera', label: '摄像头扫码', icon: Camera, desc: '手机后置摄像头' },
                    ].map((option) => (
                      <button
                        key={option.id}
                        onClick={() => {
                          setScanMode(option.id as any);
                          setShowScanSettings(false);
                        }}
                        className={`w-full p-3 rounded-2xl border transition-all flex items-center gap-3 ${
                          scanMode === option.id 
                            ? 'border-emerald-500 bg-emerald-50/50' 
                            : 'border-slate-100 bg-white hover:border-slate-200'
                        }`}
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                          scanMode === option.id ? 'bg-emerald-500 text-white' : 'bg-slate-50 text-slate-400'
                        }`}>
                          <option.icon size={16} />
                        </div>
                        <div className="text-left min-w-0">
                          <p className={`text-[11px] font-bold truncate ${scanMode === option.id ? 'text-emerald-900' : 'text-slate-700'}`}>
                            {option.label}
                          </p>
                          <p className="text-[9px] text-slate-400 truncate mt-0.5">{option.desc}</p>
                        </div>
                        {scanMode === option.id && (
                          <div className="ml-auto w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
                            <CheckCircle2 size={10} className="text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <div className="h-full w-full flex flex-col bg-white overflow-hidden relative">
      {/* Status Bar */}
      <div className="h-10 bg-white flex items-center justify-between px-8 pt-2 shrink-0">
        <span className="text-xs font-semibold">09:41</span>
        <div className="flex gap-1.5 items-center">
          <div className="w-4 h-4 rounded-full bg-slate-200" />
          <div className="w-4 h-4 rounded-full bg-slate-200" />
          <div className="w-6 h-3 rounded-sm border border-slate-300 relative">
            <div className="absolute left-0 top-0 h-full bg-slate-800 w-4/5" />
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'home' ? (
          showInventory ? (
            <motion.div
              key="inventory"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {renderInventoryContent()}
            </motion.div>
          ) : showDetectionTools ? (
            <motion.div
              key="detection"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {renderDetectionToolsContent()}
            </motion.div>
          ) : showRoomEntry ? (
            <motion.div
              key="roomEntry"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {renderRoomEntryContent()}
            </motion.div>
          ) : showNetParts ? (
            <motion.div
              key="netParts"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {renderNetPartsContent()}
            </motion.div>
          ) : showOfflineCheck ? (
            <motion.div
              key="offlineCheck"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {renderOfflineCheckContent()}
            </motion.div>
          ) : (
            <motion.div 
              key="home"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex-1 flex flex-col overflow-hidden"
            >
              {renderHomeContent()}
            </motion.div>
          )
        ) : activeTab === 'orders' ? (
          <motion.div 
            key="orders"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {renderOrdersContent()}
          </motion.div>
        ) : activeTab === 'profile' ? (
          <motion.div 
            key="profile"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {showLoginDevices ? renderLoginDevicesContent() : showCheckInRecords ? renderCheckInRecordsContent() : renderProfileContent()}
          </motion.div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-slate-300 text-xs italic">
            功能开发中...
          </div>
        )}
      </AnimatePresence>

      {/* Message Detail Modal */}
      <AnimatePresence>
        {selectedMessage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMessage(null)}
            className="absolute inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center px-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl w-full shadow-2xl overflow-hidden"
            >
              <div className="p-5">
                <div className="flex items-center gap-2.5 mb-4">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    selectedMessage.type === 'alert' ? 'bg-rose-100 text-rose-500' : selectedMessage.type === 'success' ? 'bg-emerald-100 text-emerald-500' : 'bg-blue-100 text-blue-500'
                  }`}>
                    {selectedMessage.type === 'alert' ? <AlertCircle size={18} /> : selectedMessage.type === 'success' ? <CheckCircle2 size={18} /> : <Info size={18} />}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[15px] font-bold text-slate-900">{selectedMessage.title}</h3>
                    <span className="text-[10px] text-slate-400">{selectedMessage.time}</span>
                  </div>
                </div>
                <div className="bg-slate-50 rounded-2xl p-4 mb-4">
                  <p className="text-[12px] text-slate-600 leading-relaxed">{selectedMessage.content}</p>
                </div>
                <button
                  onClick={() => setSelectedMessage(null)}
                  className="w-full py-2.5 bg-slate-100 text-slate-500 text-[12px] font-bold rounded-xl hover:bg-slate-200 transition-all"
                >
                  关闭
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Global Cancelled Order Notification */}
      <AnimatePresence>
        {cancelledOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm z-[100] flex items-center justify-center px-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              className="bg-white rounded-3xl w-full shadow-2xl overflow-hidden"
            >
              <div className="relative p-5">
                <button
                  onClick={() => setCancelledOrder(null)}
                  className="absolute top-3 right-3 w-7 h-7 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all"
                >
                  <X size={14} />
                </button>
                <div className="flex flex-col items-center text-center pt-2">
                  <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mb-4">
                    <AlertTriangle size={28} className="text-rose-500" />
                  </div>
                  <h3 className="text-[15px] font-bold text-slate-900 mb-2">工单已取消</h3>
                  <div className="bg-slate-50 rounded-xl px-4 py-3 mb-3 w-full">
                    <p className="text-[12px] text-slate-500 mb-1">工单号：<span className="font-bold text-slate-800 font-mono">{cancelledOrder.id}</span></p>
                    <p className="text-[12px] text-slate-600 leading-relaxed">已经被发单人取消，请刷新工单列表。</p>
                  </div>
                  <div className="flex items-center gap-1.5 mb-4">
                    <div className="w-6 h-6 bg-slate-100 rounded-full flex items-center justify-center">
                      <span className="text-[11px] font-bold text-slate-500 font-mono">{cancelledOrder.countdown}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">秒后自动关闭</span>
                  </div>
                  <button
                    onClick={() => setCancelledOrder(null)}
                    className="w-full py-2.5 bg-slate-100 text-slate-600 text-[12px] font-bold rounded-xl hover:bg-slate-200 transition-all active:scale-[0.98]"
                  >
                    我知道了
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Navigation */}
      <nav className="absolute bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-slate-100 px-10 py-2 flex items-center justify-between pb-5 z-40">
        {[
          { id: 'home', icon: LayoutGrid, label: '首页' },
          { id: 'orders', icon: ClipboardList, label: '工单管理' },
          { id: 'profile', icon: User, label: '我的-刘丽娟' },
        ].map((item) => (
          <button 
            key={item.id}
            onClick={() => {
              setActiveTab(item.id);
              if (item.id === 'home') { setShowInventory(false); setShowDetectionTools(false); setShowRoomEntry(false); setShowNetParts(false); setShowOfflineCheck(false); }
            }}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === item.id ? 'text-emerald-600' : 'text-slate-400'
            }`}
          >
            <div className={`p-1 rounded-lg ${activeTab === item.id ? 'bg-emerald-50' : ''}`}>
              <item.icon size={20} />
            </div>
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Android Navigation Bar */}
      <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-24 h-1 bg-slate-200 rounded-full" />
    </div>
  );
};

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      {/* Android Frame Simulation */}
      <div className="w-full max-w-[390px] h-[844px] bg-white rounded-[40px] shadow-2xl overflow-hidden border-[8px] border-slate-900 relative flex flex-col">
        <AnimatePresence mode="wait">
          {!isLoggedIn ? (
            <motion.div
              key="login"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full w-full"
            >
              <LoginPage onLogin={() => setIsLoggedIn(true)} />
            </motion.div>
          ) : (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full w-full"
            >
              <HomePage onLogout={() => setIsLoggedIn(false)} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
