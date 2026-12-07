"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

import { ACCOUNT } from "../data";
import { CaretRightIcon, SpriteIcon } from "../icons";
import {
  SkActionLink,
  SkButton,
  SkCard,
  SkCheckbox,
  SkConfirm,
  SkDatePicker,
  SkDrawer,
  SkEmpty,
  SkInput,
  SkModal,
  SkPagination,
  SkRadio,
  SkSelect,
  SkSwitch,
  SkTable,
  SkTabs,
  SkUpload,
  useSkMessage,
} from "../SettingsUI";
import {
  ALL_USERS,
  CheckCell,
  Field,
  HelpTip,
  MoreMenu,
  PickerModal,
} from "./common";
import { PERMISSION_LEAVES, PERMISSION_TREE, type PermissionNode } from "./permissions";

/* 05 成员/部门 ------------------------------------------------------------ */

type Member = {
  id: number;
  name: string;
  status: "正常" | "未激活";
  email: string;
  phone: string;
  dept: string;
  gender: string;
  no: string;
};

const INITIAL_MEMBERS: Member[] = [
  { id: 1, name: "王", status: "正常", email: "", phone: "+86 155****6033", dept: "大连华安物业管理有限公司、维修组", gender: "未知", no: "1" },
  { id: 2, name: "AAA", status: "正常", email: "", phone: "+86 138****5678", dept: "大连华安物业管理有限公司", gender: "男", no: "13" },
  { id: 3, name: "李保洁", status: "正常", email: "", phone: "+86 139****0001", dept: "保洁组", gender: "男", no: "2" },
  { id: 4, name: "张保洁", status: "正常", email: "", phone: "+86 139****0002", dept: "保洁组", gender: "男", no: "3" },
  { id: 5, name: "宋保洁", status: "正常", email: "", phone: "+86 139****0003", dept: "保洁组", gender: "男", no: "4" },
  { id: 6, name: "王保洁长", status: "正常", email: "", phone: "+86 139****0005", dept: "保洁组", gender: "男", no: "5" },
  { id: 7, name: "李安保", status: "正常", email: "", phone: "+86 139****0006", dept: "安保组", gender: "男", no: "6" },
  { id: 8, name: "张安保", status: "正常", email: "", phone: "+86 139****0007", dept: "安保组", gender: "男", no: "7" },
  { id: 9, name: "刘安保", status: "正常", email: "", phone: "+86 139****0008", dept: "安保组", gender: "男", no: "8" },
  { id: 10, name: "常安保长", status: "正常", email: "", phone: "+86 139****0009", dept: "安保组", gender: "男", no: "9" },
  { id: 11, name: "周维修", status: "正常", email: "", phone: "+86 139****0010", dept: "维修组", gender: "男", no: "10" },
  { id: 12, name: "吴维修", status: "正常", email: "", phone: "+86 139****0011", dept: "维修组", gender: "男", no: "11" },
  { id: 13, name: "郑维修长", status: "正常", email: "", phone: "+86 139****0012", dept: "维修组", gender: "男", no: "12" },
  { id: 14, name: "ttt", status: "正常", email: "", phone: "+86 132****5678", dept: "物资组", gender: "男", no: "14" },
];

const DEPT_GROUPS = ["保洁组", "安保组", "维修组", "接待组", "物资组"];

const TRANSFER_RESOURCES = [
  "招商线索",
  "招商客户",
  "跟进合同",
  "巡检任务",
  "工单任务",
  "合同审批",
  "使用资产",
  "资产管理员",
  "业户招商跟进人",
  "通用审批",
];

const LEAVE_RESOURCES = [
  { name: "招商线索", desc: "转让该成员下的所有招商线索" },
  { name: "招商客户", desc: "转让该成员下的所有招商客户" },
  { name: "跟进合同", desc: "转让该成员下的所有跟进的合同" },
  { name: "巡检任务", desc: "转让该成员下的所有巡检任务" },
  { name: "工单任务", desc: "转让该成员下的所有处理的工单任务" },
  { name: "合同审批", desc: "转让该成员下的所有正在审批中的合同" },
  { name: "使用资产", desc: "转让该成员下的所有绑定使用人的资产" },
  { name: "资产管理员", desc: "转让该成员下的所有管理的资产" },
  { name: "业户招商跟进人", desc: "转让该成员下的所有业户" },
  {
    name: "通用审批",
    desc: "交接进行中的审批、办理、后续节点、管理员、抄送及发起事项，并交接模板指定人员；保留历史与代办关系",
  },
];

type DeptRow = {
  id: number;
  name: string;
  level: string;
  count: string;
  leader: string;
};

type JobGroup = {
  id: number;
  name: string;
  positions: string[];
};

type JobMember = {
  id: number;
  name: string;
  phone: string;
  position: string;
  gender: string;
  no: string;
};

const INITIAL_JOB_GROUPS: JobGroup[] = [
  { id: 1, name: "保洁岗", positions: ["客房保洁", "大厅保洁"] },
  { id: 2, name: "安保岗", positions: ["大厅安保", "园区安保"] },
  { id: 3, name: "维修岗", positions: ["电器维修", "下水维修"] },
  { id: 4, name: "接待岗", positions: [] },
  { id: 5, name: "物资岗", positions: [] },
];

function MemberPickerModal({
  open,
  title,
  selected,
  onChange,
  onClose,
  onOk,
}: {
  open: boolean;
  title: string;
  selected: string[];
  onChange: (next: string[]) => void;
  onClose: () => void;
  onOk: () => void;
}) {
  const [keyword, setKeyword] = useState("");
  const people = ALL_USERS.filter((person) => person.name.includes(keyword));

  const toggle = (name: string) => {
    onChange(
      selected.includes(name)
        ? selected.filter((item) => item !== name)
        : [...selected, name],
    );
  };

  return (
    <SkModal
      open={open}
      title={title}
      width={800}
      className="sk-member-picker-modal"
      onClose={onClose}
      footer={
        <>
          <SkButton onClick={onClose}>取 消</SkButton>
          <SkButton variant="primary" onClick={onOk}>
            确 定
          </SkButton>
        </>
      }
    >
      <div className="sk-mp-body">
        <div className="sk-mp-left">
          <div className="sk-mp-toolbar">
            <span className="sk-mp-type">成员</span>
            <div className="sk-mp-search">
              <SkInput
                placeholder="请输入姓名"
                value={keyword}
                onChange={setKeyword}
              />
              <button type="button" className="sk-mp-search-btn" aria-label="search">
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
                </svg>
              </button>
            </div>
          </div>
          <div className="sk-mp-crumb">全部</div>
          <div className="sk-mp-selectall">
            <CheckCell checked={false} disabled onChange={() => undefined} />
            <span>全选</span>
          </div>
          <div className="sk-mp-tree">
            <div className="sk-mp-dept">
              <span className="sk-mp-avatar">楼</span>
              <span>后勤部</span>
              <span className="sk-mp-dept-icon">
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M808 384H160c-8.8 0-16 7.2-16 16v48c0 8.8 7.2 16 16 16h648c8.8 0 16-7.2 16-16v-48c0-8.8-7.2-16-16-16zm-568 96H168c-4.4 0-8 3.6-8 8v336c0 17.7 14.3 32 32 32h32c4.4 0 8-3.6 8-8V488c0-4.4-3.6-8-8-8zm272 0H408c-4.4 0-8 3.6-8 8v336c0 17.7 14.3 32 32 32h32c4.4 0 8-3.6 8-8V488c0-4.4-3.6-8-8-8zm280 0H712c-4.4 0-8 3.6-8 8v336c0 17.7 14.3 32 32 32h32c4.4 0 8-3.6 8-8V488c0-4.4-3.6-8-8-8zM864 192H160c-35.3 0-64 28.7-64 64v48c0 8.8 7.2 16 16 16h800c8.8 0 16-7.2 16-16v-48c0-35.3-28.7-64-64-64z" />
                </svg>
              </span>
            </div>
            {people.map((person) => (
              <div
                key={person.name}
                className="sk-mp-person"
                onClick={() => toggle(person.name)}
              >
                <span
                  className="sk-mp-check"
                  onClick={(event) => event.stopPropagation()}
                >
                  <CheckCell
                    checked={selected.includes(person.name)}
                    onChange={() => toggle(person.name)}
                  />
                </span>
                <span className="sk-mp-avatar">{person.name.slice(0, 2)}</span>
                <span>{person.name}</span>
              </div>
            ))}
            {people.length === 0 ? (
              <div className="sk-mp-empty">暂无成员</div>
            ) : null}
          </div>
        </div>
        <div className="sk-mp-right">
          <div className="sk-mp-right-title">已选择：</div>
          <div className="sk-mp-selected">
            {selected.length ? (
              selected.map((name) => (
                <span key={name} className="sk-mp-selected-item">
                  {name}
                  <button type="button" onClick={() => toggle(name)}>
                    ×
                  </button>
                </span>
              ))
            ) : null}
          </div>
        </div>
      </div>
    </SkModal>
  );
}

function MemberSummary({ member }: { member: Member }) {
  return (
    <div className="sk-member-summary">
      <span className="sk-edit-avatar">{member.name.slice(0, 2)}</span>
      <div className="sk-member-summary-info">
        <div className="sk-edit-profile-name">
          {member.name}
          <span className="sk-edit-status-tag">正常</span>
        </div>
        <div className="sk-member-summary-meta">
          <span>工号：{member.no}</span>
          <span>部门：{member.dept}</span>
        </div>
      </div>
    </div>
  );
}

export function MembersPage() {
  const [tab, setTab] = useState(0);
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [keyword, setKeyword] = useState("");
  const [status, setStatus] = useState("全部");
  const [selectedDept, setSelectedDept] = useState(ACCOUNT.company);
  const [directOnly, setDirectOnly] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const router = useRouter();
  const [detailId, setDetailId] = useState<number | null>(null);
  const [editMember, setEditMember] = useState<Member | null>(null);
  const [editTab, setEditTab] = useState(0);
  const [editForm, setEditForm] = useState({
    name: "",
    pinyin: "",
    phone: "",
    email: "",
    workPhone: "",
    no: "",
    dept: "",
    gender: "男",
    joinDate: "",
    role: "",
    position: "",
    title: "",
    superior: "",
    birth: "",
    idType: "",
    idNo: "",
    idAddress: "",
    politics: "",
    face: "",
    sign: "",
  });
  const [removeIds, setRemoveIds] = useState<number[] | null>(null);
  const [resetPwdFor, setResetPwdFor] = useState<Member | null>(null);
  const [resetPwd, setResetPwd] = useState("");
  const [showResetPwd, setShowResetPwd] = useState(false);
  const [buildingFor, setBuildingFor] = useState<Member | null>(null);
  const [buildingEdit, setBuildingEdit] = useState(false);
  const [buildingChecked, setBuildingChecked] = useState<string[]>([]);
  const [transferFor, setTransferFor] = useState<Member | null>(null);
  const [transferSelected, setTransferSelected] = useState<string[]>([]);
  const [suspendFor, setSuspendFor] = useState<Member | null>(null);
  const [leaveFor, setLeaveFor] = useState<Member | null>(null);
  const { show, node } = useSkMessage();

  const [treeMenu, setTreeMenu] = useState<{
    kind: "root" | "dept" | "leaf";
    name: string;
    id?: number;
    x: number;
    y: number;
  } | null>(null);

  const [pickerField, setPickerField] = useState<
    "leader" | "approver" | "superior" | "superiorEdit" | null
  >(null);
  const [pickerSelected, setPickerSelected] = useState<string[]>([]);

  const openMemberPicker = (
    field: "leader" | "approver" | "superior" | "superiorEdit",
    current: string,
  ) => {
    setPickerField(field);
    setPickerSelected(current ? current.split("、").filter(Boolean) : []);
  };

  const confirmMemberPicker = () => {
    const name = pickerSelected.join("、");
    if (pickerField === "leader") setDeptLeader(name);
    if (pickerField === "approver") setDeptApprover(name);
    if (pickerField === "superior") {
      setMemberForm((current) => ({ ...current, superior: name }));
    }
    if (pickerField === "superiorEdit") {
      setEditForm((current) => ({ ...current, superior: name }));
    }
    setPickerField(null);
  };

  const [memberDrawer, setMemberDrawer] = useState(false);
  const [memberTab, setMemberTab] = useState(0);
  const [memberForm, setMemberForm] = useState({
    avatar: "",
    name: "",
    pinyin: "",
    phone: "",
    password: "",
    showPassword: false,
    email: "",
    workPhone: "",
    no: "",
    joinDate: "",
    role: "",
    dept: "",
    position: "",
    title: "",
    superior: "",
    gender: "男",
    birth: "",
    idType: "",
    idNo: "",
    idAddress: "",
    politics: "",
    face: "",
  });
  const [importOpen, setImportOpen] = useState(false);
  const [autoDept, setAutoDept] = useState(false);
  const [fieldsOpen, setFieldsOpen] = useState(false);
  const [fieldKeyword, setFieldKeyword] = useState("");

  const [departments, setDepartments] = useState<DeptRow[]>([
    { id: 1, name: "后勤部", level: "专业部门", count: "13", leader: "王" },
  ]);
  const [deptSelected, setDeptSelected] = useState<number[]>([]);
  const [deptModal, setDeptModal] = useState<{
    mode: "add" | "edit" | "child";
    id?: number;
    parent?: string;
  } | null>(null);
  const [deptName, setDeptName] = useState("");
  const [deptLeader, setDeptLeader] = useState("王");
  const [deptUpper, setDeptUpper] = useState(ACCOUNT.company);
  const [deptApprover, setDeptApprover] = useState("");
  const [deptLevel, setDeptLevel] = useState("");
  const [deptRemove, setDeptRemove] = useState<number[] | null>(null);

  const [jobGroups, setJobGroups] = useState<JobGroup[]>(INITIAL_JOB_GROUPS);
  const [jobGroupId, setJobGroupId] = useState(1);
  const [jobPosition, setJobPosition] = useState("客房保洁");
  const [jobMembers, setJobMembers] = useState<JobMember[]>([
    { id: 1, name: "李保洁", phone: "+86 13900010001", position: "客房保洁", gender: "男", no: "2" },
    { id: 2, name: "张保洁", phone: "+86 13900010002", position: "客房保洁", gender: "男", no: "3" },
  ]);
  const [jobSelected, setJobSelected] = useState<number[]>([]);
  const [jobPickerOpen, setJobPickerOpen] = useState(false);
  const [jobPickerSelected, setJobPickerSelected] = useState<string[]>([]);
  const [jobGroupDrawer, setJobGroupDrawer] = useState<{ id?: number } | null>(null);
  const [jobPositionDrawer, setJobPositionDrawer] = useState<{
    groupId: number;
    name?: string;
  } | null>(null);
  const [jobGroupName, setJobGroupName] = useState("");
  const [jobPositionName, setJobPositionName] = useState("");
  const [jobPage, setJobPage] = useState(1);
  const [jobImportOpen, setJobImportOpen] = useState(false);
  const [jobConfirm, setJobConfirm] = useState<{
    type: "group" | "position";
    groupId: number;
    name: string;
  } | null>(null);
  const [jobMenu, setJobMenu] = useState<{
    type: "group" | "position";
    groupId: number;
    name: string;
    x: number;
    y: number;
  } | null>(null);
  const [collapsedGroups, setCollapsedGroups] = useState<number[]>([]);

  const filteredMembers = members.filter((member) => {
    if (keyword && !member.name.includes(keyword) && !member.dept.includes(keyword)) return false;
    if (status !== "全部" && member.status !== status) return false;
    if (selectedDept !== ACCOUNT.company) {
      if (selectedDept === "后勤部") {
        if (!DEPT_GROUPS.includes(member.dept) && member.dept !== "后勤部") return false;
      } else if (!member.dept.includes(selectedDept)) {
        return false;
      }
    } else if (directOnly && !member.dept.includes(ACCOUNT.company)) {
      return false;
    }
    return true;
  });
  const memberPageCount = Math.max(1, Math.ceil(filteredMembers.length / pageSize));
  const memberPage = Math.min(page, memberPageCount);
  const memberRows = filteredMembers.slice(
    (memberPage - 1) * pageSize,
    memberPage * pageSize,
  );
  const jobRows = jobMembers.filter((member) => member.position === jobPosition);
  const detail = members.find((member) => member.id === detailId);

  const treeMatches = (name: string) =>
    !keyword ||
    name.includes(keyword) ||
    members.some((member) => member.name.includes(keyword) && member.dept.includes(name));

  const startEdit = (member: Member) => {
    setEditMember(member);
    setEditTab(0);
    setEditForm({
      name: member.name,
      pinyin: "",
      phone: member.phone.replace("+86 ", ""),
      email: member.email === "--" ? "" : member.email,
      workPhone: "",
      no: member.no,
      dept: member.dept,
      gender: member.gender,
      joinDate: "",
      role: "",
      position: "",
      title: "",
      superior: "",
      birth: "",
      idType: "",
      idNo: "",
      idAddress: "",
      politics: "",
      face: "",
      sign: "",
    });
  };

  const saveMember = () => {
    if (!editMember) return;
    if (!editForm.name.trim()) {
      show("请输入成员姓名");
      return;
    }
    setMembers((current) =>
      current.map((member) =>
        member.id === editMember.id
          ? {
              ...member,
              name: editForm.name,
              email: editForm.email || "--",
              no: editForm.no,
              dept: editForm.dept,
              gender: editForm.gender,
            }
          : member,
      ),
    );
    setEditMember(null);
    show("保存成功");
  };

  const openDeptDrawer = (
    mode: "add" | "edit",
    options: {
      id?: number;
      name?: string;
      leader?: string;
      upper?: string;
      approver?: string;
      level?: string;
    },
  ) => {
    setDeptName(options.name ?? "");
    setDeptLeader(options.leader ?? "");
    setDeptUpper(options.upper ?? ACCOUNT.company);
    setDeptApprover(options.approver ?? "");
    setDeptLevel(options.level ?? "");
    setDeptModal({ mode, id: options.id, parent: options.upper });
  };

  const filteredDepts = departments.filter((dept) => dept.name.includes(keyword));

  return (
    <div className="sk-page sk-members-page">
      <SkCard className="sk-members-card">
        <SkTabs items={["成员", "部门", "岗位"]} active={tab} onChange={setTab} />

        {tab === 0 ? (
          <div className="sk-members-layout">
            <aside className="sk-members-tree">
              <div className="sk-tree-search">
                <SkInput placeholder="搜索成员或部门" value={keyword} onChange={setKeyword} />
                <button type="button" className="sk-tree-search-btn" aria-label="search">
                  <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                    <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
                  </svg>
                </button>
              </div>
              <div className="sk-tree">
                <div
                  className={`sk-tree-row${selectedDept === ACCOUNT.company ? " is-selected" : ""}`}
                  onClick={() => setSelectedDept(ACCOUNT.company)}
                >
                  <span className="sk-tree-caret">⌄</span>
                  <span>{ACCOUNT.company}</span>
                  <span
                    className="sk-tree-more"
                    onClick={(event) => {
                      event.stopPropagation();
                      const rect = event.currentTarget.getBoundingClientRect();
                      setTreeMenu({
                        kind: "root",
                        name: ACCOUNT.company,
                        x: rect.right - 8,
                        y: rect.bottom + 2,
                      });
                    }}
                  >
                    ⋮
                  </span>
                </div>
                <div className="sk-tree-group">
                  {treeMatches("后勤部") ? (
                    <>
                      <div
                        className={`sk-tree-row${selectedDept === "后勤部" ? " is-selected" : ""}`}
                        onClick={() => setSelectedDept("后勤部")}
                      >
                        <span className="sk-tree-caret">⌄</span>
                        <span>后勤部</span>
                        <span
                          className="sk-tree-more"
                          onClick={(event) => {
                            event.stopPropagation();
                            const rect = event.currentTarget.getBoundingClientRect();
                            setTreeMenu({
                              kind: "dept",
                              name: "后勤部",
                              id: 1,
                              x: rect.right - 8,
                              y: rect.bottom + 2,
                            });
                          }}
                        >
                          ⋮
                        </span>
                      </div>
                      {DEPT_GROUPS.filter(treeMatches).map((name) => (
                        <div
                          key={name}
                          className={`sk-tree-row is-leaf${
                            selectedDept === name ? " is-selected" : ""
                          }`}
                          onClick={() => setSelectedDept(name)}
                        >
                          <SpriteIcon name="org-menu-chengyuanguanli" className="sk-tree-person" />
                          <span>{name}</span>
                          <span
                            className="sk-tree-more"
                            onClick={(event) => {
                              event.stopPropagation();
                              const rect = event.currentTarget.getBoundingClientRect();
                              setTreeMenu({
                                kind: "leaf",
                                name,
                                x: rect.right - 8,
                                y: rect.bottom + 2,
                              });
                            }}
                          >
                            ⋮
                          </span>
                        </div>
                      ))}
                    </>
                  ) : null}
                </div>
              </div>
            </aside>
            <section className="sk-members-main">
              <div className="sk-toolbar sk-members-toolbar">
                <div className="sk-members-title">
                  <strong>{selectedDept}</strong>
                  <span className="sk-member-count">共{filteredMembers.length}</span>
                  <span className="sk-help-icon">ⓘ</span>
                </div>
                <div className="sk-toolbar-actions">
                  <SkButton
                    variant="primary"
                    onClick={() => {
                      setMemberTab(0);
                      setMemberForm((current) => ({
                        ...current,
                        name: "",
                        pinyin: "",
                        phone: "",
                        password: "",
                        email: "",
                        workPhone: "",
                        no: "",
                        role: "",
                        dept: "",
                        position: "",
                        title: "",
                        superior: "",
                        joinDate: "",
                        birth: "",
                        idType: "",
                        idNo: "",
                        idAddress: "",
                        politics: "",
                      }));
                      setMemberDrawer(true);
                    }}
                  >
                    <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                      <path d="M858.5 763.6a374 374 0 00-80.6-119.5 375.63 375.63 0 00-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 00-80.6 119.5A371.7 371.7 0 00136 901.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 008-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z" />
                    </svg>
                    添加成员
                  </SkButton>
                  <SkButton
                    onClick={() => router.push("/orgs/settings/member-applications")}
                  >
                    <svg
                      className="sk-btn-icon"
                      viewBox="64 64 896 896"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M688 264c0-4.4-3.6-8-8-8H296c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h384c4.4 0 8-3.6 8-8v-48zm-8 136H296c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h384c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zM480 544H296c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h184c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8zm-48 308H208V148h560v344c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V108c0-17.7-14.3-32-32-32H168c-17.7 0-32 14.3-32 32v784c0 17.7 14.3 32 32 32h264c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm356.8-74.4c29-26.3 47.2-64.3 47.2-106.6 0-79.5-64.5-144-144-144s-144 64.5-144 144c0 42.3 18.2 80.3 47.2 106.6-57 32.5-96.2 92.7-99.2 162.1-.2 4.5 3.5 8.3 8 8.3h48.1c4.2 0 7.7-3.3 8-7.6C564 871.2 621.7 816 692 816s128 55.2 131.9 124.4c.2 4.2 3.7 7.6 8 7.6H880c4.6 0 8.2-3.8 8-8.3-2.9-69.5-42.2-129.6-99.2-162.1zM692 591c44.2 0 80 35.8 80 80s-35.8 80-80 80-80-35.8-80-80 35.8-80 80-80z" />
                    </svg>
                    申请人列表
                  </SkButton>
                  <MoreMenu
                    items={[
                      { label: "成员导入", onClick: () => setImportOpen(true) },
                      { label: "拓展字段", onClick: () => setFieldsOpen(true) },
                    ]}
                    menuWidth={96}
                    menuClassName="sk-member-tool-menu"
                  />
                </div>
              </div>
              <div className="sk-member-status">
                <span>状态：</span>
                {["全部", "正常", "未激活"].map((item) => (
                  <span
                    key={item}
                    className={`sk-status-pill${status === item ? " is-active" : ""}`}
                    onClick={() => {
                      setStatus(item);
                      setPage(1);
                    }}
                  >
                    {item}
                  </span>
                ))}
                <span className="sk-grid-icon">▦</span>
              </div>
              <SkTable
                columns={[
                  {
                    key: "check",
                    title: (
                      <CheckCell
                        checked={
                          memberRows.some((member) => member.id !== 1) &&
                          memberRows
                            .filter((member) => member.id !== 1)
                            .every((member) => selected.includes(member.id))
                        }
                        onChange={() => {
                          const ids = memberRows
                            .filter((member) => member.id !== 1)
                            .map((member) => member.id);
                          const all = ids.every((id) => selected.includes(id));
                          setSelected((current) =>
                            all
                              ? current.filter((id) => !ids.includes(id))
                              : Array.from(new Set([...current, ...ids])),
                          );
                        }}
                      />
                    ),
                    width: 50,
                    align: "center",
                  },
                  { key: "name", title: "姓名", width: 65, align: "center" },
                  { key: "status", title: "账号状态", width: 73, align: "center" },
                  { key: "email", title: "邮箱", width: 45, align: "center" },
                  { key: "phone", title: "手机", width: 119, align: "center" },
                  { key: "dept", title: "部门", width: 209, align: "center" },
                  { key: "gender", title: "性别", width: 45, align: "center" },
                  { key: "no", title: "工号", width: 45, align: "center" },
                  { key: "op", title: "操作", width: 120, fixed: "right" },
                ]}
                className="sk-member-table sk-table-members"
                rowClassName={(index) =>
                  memberRows[index] && selected.includes(memberRows[index].id)
                    ? "sk-row-selected"
                    : ""
                }
                rows={memberRows.map((member) => [
                  <CheckCell
                    key="c"
                    checked={selected.includes(member.id)}
                    disabled={member.id === 1}
                    onChange={() =>
                      setSelected((current) =>
                        current.includes(member.id)
                          ? current.filter((id) => id !== member.id)
                          : [...current, member.id],
                      )
                    }
                  />,
                  member.name,
                  <span key="s" className="sk-status-dot">
                    {member.status}
                  </span>,
                  member.email,
                  member.phone,
                  member.dept,
                  member.gender,
                  member.no,
                  <span key="op">
                    <SkActionLink onClick={() => setDetailId(member.id)}>详情</SkActionLink>
                    <MoreMenu
                      label="···"
                      buttonVariant="text"
                      showCaret={false}
                      menuWidth={130}
                      menuClassName="sk-member-row-menu"
                      items={
                        member.id === 1
                          ? [
                              {
                                label: "编辑",
                                onClick: () => startEdit(member),
                              },
                              {
                                label: "重置登录密码",
                                onClick: () => {
                                  setResetPwd("");
                                  setShowResetPwd(false);
                                  setResetPwdFor(member);
                                },
                              },
                            ]
                          : [
                              {
                                label: "编辑",
                                onClick: () => startEdit(member),
                              },
                              {
                                label: "楼宇权限",
                                onClick: () => {
                                  setBuildingEdit(false);
                                  setBuildingFor(member);
                                },
                              },
                              {
                                label: "转移资源",
                                onClick: () => {
                                  setTransferSelected([]);
                                  setTransferFor(member);
                                },
                              },
                              {
                                label: "暂停账号",
                                onClick: () => setSuspendFor(member),
                              },
                              {
                                label: "重置登录密码",
                                onClick: () => {
                                  setResetPwd("");
                                  setShowResetPwd(false);
                                  setResetPwdFor(member);
                                },
                              },
                              {
                                label: "操作离职",
                                onClick: () => setLeaveFor(member),
                              },
                            ]
                      }
                    />
                  </span>,
                ])}
              />
              <div className="sk-members-footer">
                <SkSwitch checked={directOnly} onChange={setDirectOnly} />
                <span>仅展示部门的直属成员</span>
              </div>
              <SkPagination
                total={filteredMembers.length}
                page={memberPage}
                pageSize={pageSize}
                showTotal={false}
                onPageChange={(next) => setPage(next)}
                onPageSizeChange={(size) => {
                  setPageSize(size);
                  setPage(1);
                }}
              />
            </section>
          </div>
        ) : null}

        {tab === 1 ? (
          <div className="sk-members-layout">
            <aside className="sk-members-tree">
              <div className="sk-tree-search">
                <SkInput placeholder="搜索部门" value={keyword} onChange={setKeyword} />
                <button type="button" className="sk-tree-search-btn" aria-label="search">
                  <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                    <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
                  </svg>
                </button>
              </div>
              <div className="sk-tree">
                <div className="sk-tree-row is-selected">
                  <span className="sk-tree-caret">⌄</span>
                  <span>{ACCOUNT.company}</span>
                </div>
                <div className="sk-tree-group">
                  {filteredDepts.map((dept) => (
                    <div key={dept.id} className="sk-tree-row is-leaf" onClick={() => setSelectedDept(dept.name)}>
                      <span className="sk-tree-caret">⌄</span>
                      <span>{dept.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
            <section className="sk-members-main">
              <div className="sk-toolbar sk-members-toolbar">
                <div className="sk-members-title">
                  <strong>部门列表</strong>
                </div>
                <div className="sk-toolbar-actions">
                  <SkButton
                    variant="primary"
                    onClick={() => openDeptDrawer("add", {})}
                  >
                    新建部门
                  </SkButton>
                  <SkButton
                    disabled={deptSelected.length === 0}
                    onClick={() => setDeptRemove(deptSelected)}
                  >
                    批量删除部门
                  </SkButton>
                </div>
              </div>
              <SkTable
                columns={[
                  {
                    key: "check",
                    title: (
                      <CheckCell
                        checked={
                          departments.length > 0 &&
                          departments.every((dept) => deptSelected.includes(dept.id))
                        }
                        onChange={() => {
                          setDeptSelected(
                            deptSelected.length === departments.length
                              ? []
                              : departments.map((dept) => dept.id),
                          );
                        }}
                      />
                    ),
                    width: 40,
                  },
                  { key: "name", title: "部门名称" },
                  { key: "level", title: "部门层级" },
                  { key: "count", title: "部门人数" },
                  { key: "leader", title: "部门负责人" },
                  { key: "op", title: "操作" },
                ]}
                rowClassName={(index) =>
                  departments[index] && deptSelected.includes(departments[index].id)
                    ? "sk-row-selected"
                    : ""
                }
                rows={departments.map((dept) => [
                  <CheckCell
                    key="c"
                    checked={deptSelected.includes(dept.id)}
                    onChange={() =>
                      setDeptSelected((current) =>
                        current.includes(dept.id)
                          ? current.filter((id) => id !== dept.id)
                          : [...current, dept.id],
                      )
                    }
                  />,
                  dept.name,
                  dept.level,
                  dept.count,
                  dept.leader,
                  <span key="op">
                    <SkActionLink
                      onClick={() =>
                        openDeptDrawer("edit", {
                          id: dept.id,
                          name: dept.name,
                          leader: dept.leader,
                          upper: ACCOUNT.company,
                          level: dept.level,
                        })
                      }
                    >
                      编辑
                    </SkActionLink>
                    <SkActionLink
                      onClick={() =>
                        openDeptDrawer("add", { upper: dept.name })
                      }
                    >
                      添加子部门
                    </SkActionLink>
                    <SkActionLink danger onClick={() => setDeptRemove([dept.id])}>
                      删除
                    </SkActionLink>
                  </span>,
                ])}
              />
            </section>
          </div>
        ) : null}

        {tab === 2 ? (
          <div className="sk-job-layout">
            <aside className="sk-job-side">
              <div className="sk-job-tree">
                {jobGroups.map((group) => {
                  const collapsed = collapsedGroups.includes(group.id);
                  return (
                    <div key={group.id}>
                      <div
                        className="sk-job-group-row"
                        onClick={() =>
                          setCollapsedGroups((current) =>
                            collapsed
                              ? current.filter((id) => id !== group.id)
                              : [...current, group.id],
                          )
                        }
                      >
                        {group.positions.length ? (
                          <span
                            className={`sk-job-caret${
                              collapsed ? " is-collapsed" : ""
                            }`}
                          >
                            <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                              <path d="M840.4 300H183.6c-19.7 0-30.7 20.8-18.5 35l328.4 380.8c9.4 10.9 27.5 10.9 37 0L858.9 335c12.2-14.2 1.2-35-18.5-35z" />
                            </svg>
                          </span>
                        ) : (
                          <span className="sk-job-empty-icon">
                            <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                              <path d="M858.5 763.6a374 374 0 00-80.6-119.5 375.63 375.63 0 00-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 00-80.6 119.5A371.7 371.7 0 00136 901.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 008-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z" />
                            </svg>
                          </span>
                        )}
                        <span>{group.name}</span>
                        <span
                          className="sk-job-more"
                          onClick={(event) => {
                            event.stopPropagation();
                            const rect = event.currentTarget.getBoundingClientRect();
                            setJobMenu({
                              type: "group",
                              groupId: group.id,
                              name: group.name,
                              x: rect.right - 6,
                              y: rect.bottom + 5,
                            });
                          }}
                        >
                          ⋮
                        </span>
                      </div>
                      {!collapsed
                        ? group.positions.map((position) => (
                            <div
                              key={position}
                              className={`sk-job-row${
                                jobPosition === position ? " is-selected" : ""
                              }`}
                              onClick={() => {
                                setJobGroupId(group.id);
                                setJobPosition(position);
                              }}
                            >
                              <SpriteIcon
                                name="org-menu-chengyuanguanli"
                                className="sk-job-person"
                              />
                              <span>{position}</span>
                              <span
                                className="sk-job-more"
                                onClick={(event) => {
                                  event.stopPropagation();
                                  const rect =
                                    event.currentTarget.getBoundingClientRect();
                                  setJobMenu({
                                    type: "position",
                                    groupId: group.id,
                                    name: position,
                                    x: rect.right - 6,
                                    y: rect.bottom + 5,
                                  });
                                }}
                              >
                                ⋮
                              </span>
                            </div>
                          ))
                        : null}
                    </div>
                  );
                })}
              </div>
              <div className="sk-job-side-actions">
                <SkButton
                  variant="outline"
                  onClick={() => {
                    setJobGroupName("");
                    setJobGroupDrawer({});
                  }}
                >
                  <span className="sk-job-plus">+</span>
                  新建岗位组
                </SkButton>
                <SkButton
                  variant="outline"
                  onClick={() => {
                    setJobPositionName("");
                    setJobPositionDrawer({ groupId: jobGroupId });
                  }}
                >
                  <span className="sk-job-plus">+</span>
                  新建岗位
                </SkButton>
              </div>
            </aside>
            <section className="sk-job-main">
              <div className="sk-toolbar sk-job-toolbar">
                <div className="sk-job-title">
                  <strong>{jobPosition}</strong>
                  <span className="sk-job-count">{jobRows.length}</span>
                  <HelpTip text="当前岗位的成员数量" />
                </div>
                <div className="sk-toolbar-actions">
                  <SkButton
                    variant="outline"
                    onClick={() => setJobImportOpen(true)}
                  >
                    批量导入岗位
                  </SkButton>
                  <SkButton
                    variant="primary"
                    onClick={() => {
                      setJobPickerSelected([]);
                      setJobPickerOpen(true);
                    }}
                  >
                    <svg
                      className="sk-btn-icon"
                      viewBox="64 64 896 896"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d="M858.5 763.6a374 374 0 00-80.6-119.5 375.63 375.63 0 00-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 00-80.6 119.5A371.7 371.7 0 00136 901.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 008-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z" />
                    </svg>
                    添加成员
                  </SkButton>
                  <SkButton
                    variant="danger"
                    disabled={jobSelected.length === 0}
                    onClick={() => {
                      setJobMembers((current) =>
                        current.filter((member) => !jobSelected.includes(member.id)),
                      );
                      setJobSelected([]);
                      show("移除成功");
                    }}
                  >
                    移除成员
                  </SkButton>
                </div>
              </div>
              <SkTable
                columns={[
                  {
                    key: "check",
                    title: (
                      <CheckCell
                        checked={
                          jobRows.length > 0 &&
                          jobRows.every((member) => jobSelected.includes(member.id))
                        }
                        onChange={() =>
                          setJobSelected(
                            jobSelected.length === jobRows.length
                              ? []
                              : jobRows.map((member) => member.id),
                          )
                        }
                      />
                    ),
                    width: 50,
                    align: "center",
                  },
                  { key: "name", title: "姓名", width: 93 },
                  { key: "phone", title: "电话", width: 222 },
                  { key: "position", title: "岗位", width: 114 },
                  { key: "gender", title: "性别", width: 79 },
                  { key: "no", title: "工号", width: 79 },
                  { key: "op", title: "操作", width: 111 },
                ]}
                rowClassName={(index) =>
                  jobRows[index] && jobSelected.includes(jobRows[index].id)
                    ? "sk-row-selected"
                    : ""
                }
                rows={jobRows.map((member) => [
                  <CheckCell
                    key="c"
                    checked={jobSelected.includes(member.id)}
                    onChange={() =>
                      setJobSelected((current) =>
                        current.includes(member.id)
                          ? current.filter((id) => id !== member.id)
                          : [...current, member.id],
                      )
                    }
                  />,
                  member.name,
                  member.phone,
                  member.position,
                  member.gender,
                  member.no,
                  <SkActionLink
                    key="op"
                    onClick={() => {
                      setJobMembers((current) =>
                        current.filter((item) => item.id !== member.id),
                      );
                      show("移除成功");
                    }}
                  >
                    移除
                  </SkActionLink>,
                ])}
                className="sk-table-jobs"
              />
              <SkPagination
                total={jobRows.length}
                page={jobPage}
                pageSize={10}
                showTotal={false}
                onPageChange={setJobPage}
              />
            </section>

            {jobMenu ? (
              <>
                <div
                  className="sk-tree-menu-backdrop"
                  onClick={() => setJobMenu(null)}
                />
                <div
                  className={`sk-tree-menu sk-job-menu${
                    jobMenu.type === "position" ? " is-position" : ""
                  }`}
                  style={{
                    left: jobMenu.x - 28,
                    top: jobMenu.y,
                  }}
                  role="menu"
                >
                  <button
                    type="button"
                    className="sk-tree-menu-item"
                    onClick={() => {
                      const node = jobMenu;
                      setJobMenu(null);
                      if (node.type === "group") {
                        setJobGroupName(node.name);
                        setJobGroupDrawer({ id: node.groupId });
                      } else {
                        setJobPositionName(node.name);
                        setJobPositionDrawer({
                          groupId: node.groupId,
                          name: node.name,
                        });
                      }
                    }}
                  >
                    编辑
                  </button>
                  <button
                    type="button"
                    className="sk-tree-menu-item"
                    onClick={() => {
                      const node = jobMenu;
                      setJobMenu(null);
                      setJobConfirm({
                        type: node.type,
                        groupId: node.groupId,
                        name: node.name,
                      });
                    }}
                  >
                    {jobMenu.type === "group" ? "删除岗位组" : "删除岗位"}
                  </button>
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </SkCard>

      <SkDrawer
        open={detailId !== null}
        title="成员详情"
        width={520}
        onClose={() => setDetailId(null)}
        footer={
          <>
            <SkButton onClick={() => setDetailId(null)}>关 闭</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (detail) startEdit(detail);
                setDetailId(null);
              }}
            >
              编 辑
            </SkButton>
          </>
        }
      >
        {detail ? (
          <div className="sk-drawer-form">
            <Field label="姓名">
              <div className="sk-field-value">{detail.name}</div>
            </Field>
            <Field label="账号状态">
              <div className="sk-field-value">{detail.status}</div>
            </Field>
            <Field label="手机">
              <div className="sk-field-value">{detail.phone}</div>
            </Field>
            <Field label="邮箱">
              <div className="sk-field-value">{detail.email}</div>
            </Field>
            <Field label="部门">
              <div className="sk-field-value">{detail.dept}</div>
            </Field>
            <Field label="性别">
              <div className="sk-field-value">{detail.gender}</div>
            </Field>
            <Field label="工号">
              <div className="sk-field-value">{detail.no}</div>
            </Field>
            <Field label="所属角色">
              <div className="sk-field-value">普通成员</div>
            </Field>
          </div>
        ) : null}
      </SkDrawer>

      <SkDrawer
        open={editMember !== null}
        title="编辑成员"
        width={600}
        className="sk-member-edit-drawer"
        onClose={() => setEditMember(null)}
        footer={
          <>
            <SkButton onClick={() => setEditMember(null)}>取 消</SkButton>
            <SkButton variant="primary" onClick={saveMember}>
              保 存
            </SkButton>
          </>
        }
      >
        {editMember ? (
          <>
            <div className="sk-edit-profile">
              <span className="sk-edit-avatar">
                {editMember.name.slice(0, 2)}
              </span>
              <div className="sk-edit-profile-info">
                <div className="sk-edit-profile-name">
                  {editMember.name}
                  <span className="sk-edit-status-tag">正常</span>
                </div>
                <div className="sk-edit-profile-no">工号：{editMember.no}</div>
              </div>
            </div>
            <div className="sk-member-drawer-tabs">
              <SkTabs
                items={["基本信息", "工作信息", "个人信息"]}
                active={editTab}
                onChange={setEditTab}
              />
            </div>
            {editTab === 0 ? (
              <div className="sk-drawer-form sk-member-form">
                <Field label="成员姓名" required>
                  <SkInput
                    placeholder="请输入成员姓名"
                    value={editForm.name}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, name: value }))
                    }
                  />
                </Field>
                <Field label="姓名拼音">
                  <SkInput
                    placeholder="请输入姓名拼音"
                    value={editForm.pinyin}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, pinyin: value }))
                    }
                  />
                </Field>
                <Field label="工号">
                  <SkInput
                    placeholder="请输入员工工号"
                    value={editForm.no}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, no: value }))
                    }
                  />
                </Field>
                <Field label="手机号码" required>
                  <div className="sk-phone-input">
                    <span className="sk-phone-addon">+86</span>
                    <SkInput
                      placeholder="请输入成员手机号码"
                      value={editForm.phone}
                      disabled
                      onChange={(value) =>
                        setEditForm((current) => ({ ...current, phone: value }))
                      }
                    />
                  </div>
                </Field>
                <Field label="邮箱地址">
                  <SkInput
                    placeholder="请输入邮箱地址"
                    value={editForm.email}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, email: value }))
                    }
                  />
                </Field>
                <Field label="工作电话">
                  <SkInput
                    placeholder="请输入工作电话"
                    value={editForm.workPhone}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, workPhone: value }))
                    }
                  />
                </Field>
                <Field label="成员头像">
                  <SkUpload
                    square
                    value={memberForm.avatar}
                    onChange={(value) =>
                      setMemberForm((current) => ({ ...current, avatar: value }))
                    }
                  />
                </Field>
              </div>
            ) : null}
            {editTab === 1 ? (
              <div className="sk-drawer-form sk-member-form">
                <Field label="入职时间">
                  <SkDatePicker
                    placeholder="请选择入职时间"
                    value={editForm.joinDate}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, joinDate: value }))
                    }
                  />
                </Field>
                <Field label="所属角色">
                  <SkSelect
                    placeholder="请选择角色"
                    value={editForm.role}
                    options={["超级管理员", "使用人员"]}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, role: value }))
                    }
                  />
                </Field>
                <Field label="所属部门" required>
                  <SkSelect
                    placeholder="请选择成员所属部门"
                    value={editForm.dept}
                    options={[ACCOUNT.company, "后勤部", ...DEPT_GROUPS]}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, dept: value }))
                    }
                  />
                </Field>
                <Field label="直属上级">
                  <div className="sk-dept-person">
                    {editForm.superior ? (
                      <span className="sk-dept-chip">
                        {editForm.superior}
                        <button
                          type="button"
                          onClick={() =>
                            setEditForm((current) => ({
                              ...current,
                              superior: "",
                            }))
                          }
                        >
                          ×
                        </button>
                      </span>
                    ) : null}
                    <button
                      type="button"
                      className="sk-dept-pencil"
                      aria-label="选择直属上级"
                      onClick={() =>
                        openMemberPicker("superiorEdit", editForm.superior)
                      }
                    >
                      <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                        <path d="M257.7 752c2 0 4-.2 6-.5L431.9 722c2-.4 3.9-1.3 5.3-2.8l423.9-423.9a9.96 9.96 0 000-14.1L694.9 114.9c-1.9-1.9-4.4-2.9-7.1-2.9s-5.2 1-7.1 2.9L256.8 538.8c-1.5 1.5-2.4 3.3-2.8 5.3l-29.5 168.2a33.5 33.5 0 009.4 29.8c6.6 6.4 14.9 9.9 23.8 9.9zM725.9 92.1L820.9 187c1.5 1.5 1.5 3.9 0 5.4l-47.4 47.4c-1.5 1.5-3.9 1.5-5.4 0l-95-95c-1.5-1.5-1.5-3.9 0-5.4l47.4-47.4c1.5-1.5 3.9-1.5 5.4 0z" />
                      </svg>
                    </button>
                  </div>
                </Field>
                <Field label="职位">
                  <SkInput
                    placeholder="请输入成员职位"
                    value={editForm.position}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, position: value }))
                    }
                  />
                </Field>
                <Field label="职称">
                  <SkInput
                    placeholder="请输入职称"
                    value={editForm.title}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, title: value }))
                    }
                  />
                </Field>
              </div>
            ) : null}
            {editTab === 2 ? (
              <div className="sk-drawer-form sk-member-form">
                <Field label="成员性别">
                  <div className="sk-radio-row">
                    {["男", "女", "未知"].map((item) => (
                      <SkRadio
                        key={item}
                        label={item}
                        checked={editForm.gender === item}
                        onChange={() =>
                          setEditForm((current) => ({
                            ...current,
                            gender: item,
                          }))
                        }
                      />
                    ))}
                  </div>
                </Field>
                <Field label="出生年月">
                  <SkDatePicker
                    placeholder="请选择出生年月"
                    value={editForm.birth}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, birth: value }))
                    }
                  />
                </Field>
                <Field label="证件类型">
                  <SkSelect
                    placeholder="请选择证件类型"
                    value={editForm.idType}
                    options={["身份证", "护照", "港澳通行证", "台湾通行证"]}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, idType: value }))
                    }
                  />
                </Field>
                <Field label="证件号码">
                  <SkInput
                    placeholder="请输入证件号码"
                    value={editForm.idNo}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, idNo: value }))
                    }
                  />
                </Field>
                <Field label="证件地址">
                  <SkInput
                    placeholder="请输入证件地址"
                    value={editForm.idAddress}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, idAddress: value }))
                    }
                  />
                </Field>
                <Field label="政治面貌">
                  <SkSelect
                    placeholder="请选择政治面貌"
                    value={editForm.politics}
                    options={["群众", "中共党员", "共青团员", "民主党派"]}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, politics: value }))
                    }
                  />
                </Field>
                <Field label="成员人脸照片">
                  <SkUpload
                    label="上传"
                    value={editForm.face}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, face: value }))
                    }
                  />
                </Field>
                <Field label="电子签名">
                  <SkUpload
                    label="上传"
                    value={editForm.sign}
                    onChange={(value) =>
                      setEditForm((current) => ({ ...current, sign: value }))
                    }
                  />
                </Field>
              </div>
            ) : null}
          </>
        ) : null}
      </SkDrawer>

      <SkConfirm
        open={removeIds !== null}
        content={`确定删除选中的 ${removeIds?.length ?? 0} 位成员吗？`}
        danger
        onCancel={() => setRemoveIds(null)}
        onOk={() => {
          setMembers((current) => current.filter((member) => !removeIds?.includes(member.id)));
          setSelected((current) => current.filter((id) => !removeIds?.includes(id)));
          setRemoveIds(null);
          show("删除成功");
        }}
      />

      <SkDrawer
        open={deptModal !== null}
        title={deptModal?.mode === "edit" ? "编辑部门" : "新增部门"}
        width={450}
        className="sk-dept-drawer"
        onClose={() => setDeptModal(null)}
        footer={
          <>
            <SkButton onClick={() => setDeptModal(null)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (!deptName.trim()) {
                  show("请输入部门名称");
                  return;
                }
                if (deptModal?.mode === "edit" && deptModal.id) {
                  setDepartments((current) =>
                    current.map((dept) =>
                      dept.id === deptModal.id
                        ? { ...dept, name: deptName, leader: deptLeader }
                        : dept,
                    ),
                  );
                } else {
                  setDepartments((current) => [
                    ...current,
                    {
                      id: Date.now(),
                      name: deptName,
                      level: deptLevel || "专业部门",
                      count: "0",
                      leader: deptLeader,
                    },
                  ]);
                }
                setDeptModal(null);
                show("保存成功");
              }}
            >
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-drawer-form sk-dept-form">
          <Field label="部门名称" required>
            <SkInput
              placeholder="请输入部门名称"
              value={deptName}
              onChange={setDeptName}
            />
          </Field>
          <Field label="上级部门" required>
            <SkSelect
              value={deptUpper}
              options={[ACCOUNT.company, ...departments.map((dept) => dept.name)]}
              onChange={setDeptUpper}
            />
          </Field>
          <Field label="部门负责人">
            <div className="sk-dept-person">
              {deptLeader ? (
                <span className="sk-dept-chip">
                  {deptLeader}
                  <button type="button" onClick={() => setDeptLeader("")}>
                    ×
                  </button>
                </span>
              ) : null}
              <button
                type="button"
                className="sk-dept-pencil"
                aria-label="选择部门负责人"
                onClick={() => openMemberPicker("leader", deptLeader)}
              >
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M257.7 752c2 0 4-.2 6-.5L431.9 722c2-.4 3.9-1.3 5.3-2.8l423.9-423.9a9.96 9.96 0 000-14.1L694.9 114.9c-1.9-1.9-4.4-2.9-7.1-2.9s-5.2 1-7.1 2.9L256.8 538.8c-1.5 1.5-2.4 3.3-2.8 5.3l-29.5 168.2a33.5 33.5 0 009.4 29.8c6.6 6.4 14.9 9.9 23.8 9.9zM725.9 92.1L820.9 187c1.5 1.5 1.5 3.9 0 5.4l-47.4 47.4c-1.5 1.5-3.9 1.5-5.4 0l-95-95c-1.5-1.5-1.5-3.9 0-5.4l47.4-47.4c1.5-1.5 3.9-1.5 5.4 0z" />
                </svg>
              </button>
            </div>
          </Field>
          <Field
            label={
              <span className="sk-dept-label">
                部门审批负责人
                <HelpTip text="部门审批负责人" />
              </span>
            }
          >
            <div className="sk-dept-person">
              {deptApprover ? (
                <span className="sk-dept-chip">
                  {deptApprover}
                  <button type="button" onClick={() => setDeptApprover("")}>
                    ×
                  </button>
                </span>
              ) : null}
              <button
                type="button"
                className="sk-dept-pencil"
                aria-label="选择部门审批负责人"
                onClick={() => openMemberPicker("approver", deptApprover)}
              >
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M257.7 752c2 0 4-.2 6-.5L431.9 722c2-.4 3.9-1.3 5.3-2.8l423.9-423.9a9.96 9.96 0 000-14.1L694.9 114.9c-1.9-1.9-4.4-2.9-7.1-2.9s-5.2 1-7.1 2.9L256.8 538.8c-1.5 1.5-2.4 3.3-2.8 5.3l-29.5 168.2a33.5 33.5 0 009.4 29.8c6.6 6.4 14.9 9.9 23.8 9.9zM725.9 92.1L820.9 187c1.5 1.5 1.5 3.9 0 5.4l-47.4 47.4c-1.5 1.5-3.9 1.5-5.4 0l-95-95c-1.5-1.5-1.5-3.9 0-5.4l47.4-47.4c1.5-1.5 3.9-1.5 5.4 0z" />
                </svg>
              </button>
            </div>
          </Field>
          <Field
            label={
              <span className="sk-dept-label">
                部门层级
                <HelpTip text="请选择部门层级" />
              </span>
            }
            required
          >
            <SkSelect
              placeholder="请选择部门层级"
              value={deptLevel}
              options={[
                "区域分公司",
                "分公司",
                "项目组",
                "项目部",
                "专业部门",
                "供应商",
              ]}
              onChange={setDeptLevel}
            />
          </Field>
        </div>
      </SkDrawer>

      <SkConfirm
        open={deptRemove !== null}
        content={`确定删除选中的 ${deptRemove?.length ?? 0} 个部门吗？`}
        danger
        onCancel={() => setDeptRemove(null)}
        onOk={() => {
          setDepartments((current) => current.filter((dept) => !deptRemove?.includes(dept.id)));
          setDeptSelected((current) => current.filter((id) => !deptRemove?.includes(id)));
          setDeptRemove(null);
          show("删除成功");
        }}
      />

      {treeMenu ? (
        <>
          <div
            className="sk-tree-menu-backdrop"
            onClick={() => setTreeMenu(null)}
          />
          <div
            className="sk-tree-menu"
            style={{ left: treeMenu.x - 110, top: treeMenu.y }}
            role="menu"
          >
            {treeMenu.kind === "root" ? (
              <button
                type="button"
                className="sk-tree-menu-item"
                onClick={() => {
                  const name = treeMenu.name;
                  setTreeMenu(null);
                  openDeptDrawer("add", { upper: name });
                }}
              >
                添加子部门
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="sk-tree-menu-item"
                  onClick={() => {
                    const node = treeMenu;
                    setTreeMenu(null);
                    const found = departments.find(
                      (dept) => dept.name === node.name,
                    );
                    openDeptDrawer("edit", {
                      id: found?.id,
                      name: node.name,
                      leader: found?.leader,
                      upper: ACCOUNT.company,
                      level: found?.level,
                    });
                  }}
                >
                  编辑部门
                </button>
                <button
                  type="button"
                  className="sk-tree-menu-item"
                  onClick={() => {
                    const node = treeMenu;
                    setTreeMenu(null);
                    openDeptDrawer("add", { upper: node.name });
                  }}
                >
                  添加子部门
                </button>
                <button
                  type="button"
                  className="sk-tree-menu-item"
                  onClick={() => {
                    const node = treeMenu;
                    setTreeMenu(null);
                    const found = departments.find(
                      (dept) => dept.name === node.name,
                    );
                    if (found) setDeptRemove([found.id]);
                    else show("删除成功");
                  }}
                >
                  删除
                </button>
              </>
            )}
          </div>
        </>
      ) : null}

      <MemberPickerModal
        open={pickerField !== null}
        title={
          pickerField === "superior" || pickerField === "superiorEdit"
            ? "请选择上级"
            : "请选择成员"
        }
        selected={pickerSelected}
        onChange={setPickerSelected}
        onClose={() => setPickerField(null)}
        onOk={confirmMemberPicker}
      />

      <SkDrawer
        open={memberDrawer}
        title="添加成员"
        width={600}
        className="sk-member-drawer"
        onClose={() => setMemberDrawer(false)}
        footer={
          <>
            <SkButton onClick={() => setMemberDrawer(false)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (!memberForm.name.trim()) {
                  show("请输入成员姓名");
                  return;
                }
                if (!memberForm.phone.trim()) {
                  show("请输入成员手机号");
                  return;
                }
                setMembers((current) => [
                  ...current,
                  {
                    id: Date.now(),
                    name: memberForm.name,
                    status: "正常",
                    email: memberForm.email || "--",
                    phone: `+86 ${memberForm.phone}`,
                    dept: memberForm.dept || ACCOUNT.company,
                    gender: memberForm.gender,
                    no: memberForm.no || "--",
                  },
                ]);
                setMemberDrawer(false);
                show("添加成功");
              }}
            >
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-member-alert">
          <span className="sk-member-alert-icon">i</span>
          <span>
            未注册手机号添加后状态为“待激活”，业务类操作无法选择该成员。请及时通知该成员登录手机号自动激活。
          </span>
        </div>
        <div className="sk-member-drawer-tabs">
          <SkTabs
            items={["基本信息", "工作信息", "个人信息"]}
            active={memberTab}
            onChange={setMemberTab}
          />
        </div>
        {memberTab === 0 ? (
          <div className="sk-drawer-form sk-member-form">
            <Field label="成员头像">
              <SkUpload
                square
                value={memberForm.avatar}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, avatar: value }))
                }
              />
            </Field>
            <Field label="成员姓名" required>
              <SkInput
                placeholder="请输入成员姓名"
                value={memberForm.name}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, name: value }))
                }
              />
            </Field>
            <Field label="姓名拼音">
              <SkInput
                placeholder="请输入姓名拼音"
                value={memberForm.pinyin}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, pinyin: value }))
                }
              />
            </Field>
            <Field label="成员手机号" required>
              <div className="sk-phone-input">
                <span className="sk-phone-addon">+86</span>
                <SkInput
                  placeholder="请输入成员手机号码"
                  value={memberForm.phone}
                  onChange={(value) =>
                    setMemberForm((current) => ({ ...current, phone: value }))
                  }
                />
              </div>
            </Field>
            <Field
              label={
                <span className="sk-dept-label">
                  密码
                  <HelpTip text="密码长度需大于8位" />
                </span>
              }
            >
              <div className="sk-password-input">
                <SkInput
                  type={memberForm.showPassword ? "text" : "password"}
                  placeholder="请输入长度大于8位的安全密码"
                  value={memberForm.password}
                  onChange={(value) =>
                    setMemberForm((current) => ({ ...current, password: value }))
                  }
                />
                <button
                  type="button"
                  className="sk-password-eye"
                  aria-label="显示密码"
                  onClick={() =>
                    setMemberForm((current) => ({
                      ...current,
                      showPassword: !current.showPassword,
                    }))
                  }
                >
                  <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                    <path d="M942.3 469.7C854.1 321.2 697.8 228 512 228S169.9 321.2 81.7 469.7a64.7 64.7 0 000 68.6C169.9 686.8 326.2 780 512 780s342.1-93.2 430.3-241.7a64.7 64.7 0 000-68.6zM512 706c-155.5 0-292.2-78.7-371.9-194C219.8 396.7 356.5 318 512 318s292.2 78.7 371.9 194C804.2 627.3 667.5 706 512 706z" />
                    <path d="M512 378a134 134 0 100 268 134 134 0 000-268zm0 204a70 70 0 110-140 70 70 0 010 140z" />
                  </svg>
                </button>
              </div>
            </Field>
            <Field label="邮箱地址">
              <SkInput
                placeholder="请输入邮箱地址"
                value={memberForm.email}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, email: value }))
                }
              />
            </Field>
            <Field label="工作电话">
              <SkInput
                placeholder="请输入工作电话"
                value={memberForm.workPhone}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, workPhone: value }))
                }
              />
            </Field>
            <Field label="工号">
              <SkInput
                placeholder="请输入员工工号"
                value={memberForm.no}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, no: value }))
                }
              />
            </Field>
          </div>
        ) : null}
        {memberTab === 1 ? (
          <div className="sk-drawer-form sk-member-form">
            <Field label="入职时间">
              <SkDatePicker
                placeholder="请选择入职时间"
                value={memberForm.joinDate}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, joinDate: value }))
                }
              />
            </Field>
            <Field label="所属角色">
              <SkSelect
                placeholder="请选择角色"
                value={memberForm.role}
                options={["超级管理员", "使用人员"]}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, role: value }))
                }
              />
            </Field>
            <Field label="所属部门" required>
              <SkSelect
                placeholder="请选择成员所属部门"
                value={memberForm.dept}
                options={[ACCOUNT.company, "后勤部", ...DEPT_GROUPS]}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, dept: value }))
                }
              />
            </Field>
            <Field label="职位">
              <SkInput
                placeholder="请输入成员职位"
                value={memberForm.position}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, position: value }))
                }
              />
            </Field>
            <Field label="职称">
              <SkInput
                placeholder="请输入职称"
                value={memberForm.title}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, title: value }))
                }
              />
            </Field>
            <Field label="直属上级">
              <div className="sk-dept-person">
                {memberForm.superior ? (
                  <span className="sk-dept-chip">
                    {memberForm.superior}
                    <button
                      type="button"
                      onClick={() =>
                        setMemberForm((current) => ({ ...current, superior: "" }))
                      }
                    >
                      ×
                    </button>
                  </span>
                ) : null}
                <button
                  type="button"
                  className="sk-dept-pencil"
                  aria-label="选择直属上级"
                  onClick={() =>
                    openMemberPicker("superior", memberForm.superior)
                  }
                >
                  <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                    <path d="M257.7 752c2 0 4-.2 6-.5L431.9 722c2-.4 3.9-1.3 5.3-2.8l423.9-423.9a9.96 9.96 0 000-14.1L694.9 114.9c-1.9-1.9-4.4-2.9-7.1-2.9s-5.2 1-7.1 2.9L256.8 538.8c-1.5 1.5-2.4 3.3-2.8 5.3l-29.5 168.2a33.5 33.5 0 009.4 29.8c6.6 6.4 14.9 9.9 23.8 9.9zM725.9 92.1L820.9 187c1.5 1.5 1.5 3.9 0 5.4l-47.4 47.4c-1.5 1.5-3.9 1.5-5.4 0l-95-95c-1.5-1.5-1.5-3.9 0-5.4l47.4-47.4c1.5-1.5 3.9-1.5 5.4 0z" />
                  </svg>
                </button>
              </div>
            </Field>
          </div>
        ) : null}
        {memberTab === 2 ? (
          <div className="sk-drawer-form sk-member-form">
            <Field label="成员性别">
              <div className="sk-radio-row">
                {["男", "女", "未知"].map((item) => (
                  <SkRadio
                    key={item}
                    label={item}
                    checked={memberForm.gender === item}
                    onChange={() =>
                      setMemberForm((current) => ({ ...current, gender: item }))
                    }
                  />
                ))}
              </div>
            </Field>
            <Field label="出生年月">
              <SkDatePicker
                placeholder="请选择出生年月"
                value={memberForm.birth}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, birth: value }))
                }
              />
            </Field>
            <Field label="证件类型">
              <SkSelect
                placeholder="请选择证件类型"
                value={memberForm.idType}
                options={["身份证", "护照", "港澳通行证", "台湾通行证", "华侨证", "士兵证", "军官证", "其他"]}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, idType: value }))
                }
              />
            </Field>
            <Field label="证件号码">
              <SkInput
                placeholder="请输入证件号码"
                value={memberForm.idNo}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, idNo: value }))
                }
              />
            </Field>
            <Field label="证件地址">
              <SkInput
                placeholder="请输入证件地址"
                value={memberForm.idAddress}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, idAddress: value }))
                }
              />
            </Field>
            <Field label="政治面貌">
              <SkSelect
                placeholder="请选择政治面貌"
                value={memberForm.politics}
                options={["群众", "中共党员", "预备党员", "共青团员", "无党派人士"]}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, politics: value }))
                }
              />
            </Field>
            <Field label="成员人脸照片">
              <SkUpload
                label="上传"
                value={memberForm.face}
                onChange={(value) =>
                  setMemberForm((current) => ({ ...current, face: value }))
                }
              />
            </Field>
          </div>
        ) : null}
      </SkDrawer>

      <SkModal
        open={importOpen}
        title="导入成员"
        width={600}
        className="sk-import-modal"
        onClose={() => setImportOpen(false)}
        footer={
          <div className="sk-import-footer">
            <SkButton onClick={() => show("模板下载")}>模板下载</SkButton>
            <div className="sk-import-actions">
              <SkButton onClick={() => setImportOpen(false)}>取 消</SkButton>
              <SkButton
                variant="primary"
                onClick={() => {
                  setImportOpen(false);
                  show("导入成功");
                }}
              >
                确 认
              </SkButton>
            </div>
          </div>
        }
      >
        <label className="sk-import-drop">
          <input type="file" accept=".xlsx,.xls" hidden />
          <svg className="sk-import-icon" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden>
            <path d="M885.2 446.3l-.2-.8-112.2-285.1c-5-16.1-19.9-27.2-36.8-27.2H281.2c-17 0-32.1 11.3-36.9 27.6L139.4 443l-.3.7-.2.8c-1.3 4.9-1.7 9.9-1 14.8-.1 1.6-.2 3.2-.2 4.8V830a60.9 60.9 0 0060.8 60.8h627.2c33.5 0 60.8-27.3 60.9-60.8V464.1c0-1.3 0-2.6-.1-3.7.4-4.9 0-9.6-1.3-14.1zM512 623.9l-79.1-79.1h46.4V368h65.4v176.8h46.4L512 623.9zM840.8 464.1l-.1 1.3v364.4H183.3V465.4c0-.4-.1-.9-.1-1.3h145.2V341.3h367.2v122.8h145.2z" />
          </svg>
          <div className="sk-import-main">点击或将文件拖拽到这里上传</div>
          <div className="sk-import-sub">支持扩展名: .xls、.xlsx</div>
        </label>
        <div className="sk-import-option">
          <span>
            自动生成部门
            <HelpTip text="根据导入内容自动生成部门" />
          </span>
          <span className="sk-import-switch">
            <SkSwitch checked={autoDept} onChange={setAutoDept} />
            <span>{autoDept ? "是" : "否"}</span>
          </span>
        </div>
      </SkModal>

      <SkDrawer
        open={fieldsOpen}
        title="拓展字段"
        width={1040}
        className="sk-field-drawer"
        onClose={() => setFieldsOpen(false)}
      >
        <div className="sk-field-alert">统一配置字段名称、类型及填写规则。</div>
        <div className="sk-field-card">
          <div className="sk-field-toolbar">
            <span className="sk-field-count">
              已配置字段 <b>0</b>
            </span>
            <div className="sk-field-search">
              <SkInput
                placeholder="请输入字段名称"
                value={fieldKeyword}
                onChange={setFieldKeyword}
              />
              <button type="button" className="sk-field-search-btn" aria-label="search">
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
                </svg>
              </button>
            </div>
            <SkButton
              variant="primary"
              className="sk-field-add"
              onClick={() => show("新增字段")}
            >
              + 新增
            </SkButton>
          </div>
          <div className="sk-field-table">
            <div className="sk-field-tr sk-field-th">
              <span>字段名称</span>
              <span>字段类型</span>
              <span>是否必填</span>
              <span>排序</span>
              <span>操作</span>
            </div>
            <div className="sk-field-empty">
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M832 320H192c-17.7 0-32 14.3-32 32v384c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V352c0-17.7-14.3-32-32-32zm-40 416H232V392h560v344zM760 256H264c-4.4 0-8 3.6-8 8v32c0 4.4 3.6 8 8 8h496c4.4 0 8-3.6 8-8v-32c0-4.4-3.6-8-8-8z" />
              </svg>
              <span>暂无数据</span>
            </div>
          </div>
        </div>
      </SkDrawer>

      <MemberPickerModal
        open={jobPickerOpen}
        title="请选择成员"
        selected={jobPickerSelected}
        onChange={setJobPickerSelected}
        onClose={() => setJobPickerOpen(false)}
        onOk={() => {
          const next = ALL_USERS.filter(
            (person) =>
              jobPickerSelected.includes(person.name) &&
              !jobMembers.some(
                (member) =>
                  member.name === person.name &&
                  member.position === jobPosition,
              ),
          ).map((person, index) => ({
            id: Date.now() + index,
            name: person.name,
            phone: person.phone.replace("****", "0001"),
            position: jobPosition,
            gender: "男",
            no: person.no,
          }));
          setJobMembers((current) => [...current, ...next]);
          setJobPickerSelected([]);
          setJobPickerOpen(false);
          show("添加成功");
        }}
      />

      <SkDrawer
        open={jobGroupDrawer !== null}
        title={jobGroupDrawer?.id ? "编辑岗位组" : "新增岗位组"}
        width={450}
        className="sk-job-drawer"
        onClose={() => setJobGroupDrawer(null)}
        footer={
          <>
            <SkButton onClick={() => setJobGroupDrawer(null)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (!jobGroupName.trim()) {
                  show("请输入岗位组名称");
                  return;
                }
                if (jobGroupDrawer?.id) {
                  setJobGroups((current) =>
                    current.map((group) =>
                      group.id === jobGroupDrawer.id
                        ? { ...group, name: jobGroupName }
                        : group,
                    ),
                  );
                } else {
                  setJobGroups((current) => [
                    ...current,
                    { id: Date.now(), name: jobGroupName, positions: [] },
                  ]);
                }
                setJobGroupDrawer(null);
                show("保存成功");
              }}
            >
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-drawer-form sk-job-form">
          <Field label="岗位组名称：">
            <SkInput
              placeholder="请输入岗位组名称"
              value={jobGroupName}
              onChange={setJobGroupName}
            />
          </Field>
        </div>
      </SkDrawer>

      <SkDrawer
        open={jobPositionDrawer !== null}
        title={jobPositionDrawer?.name ? "编辑岗位" : "新增岗位"}
        width={450}
        className="sk-job-drawer"
        onClose={() => setJobPositionDrawer(null)}
        footer={
          <>
            <SkButton onClick={() => setJobPositionDrawer(null)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (!jobPositionName.trim()) {
                  show("请输入岗位名称");
                  return;
                }
                const targetGroupId = jobPositionDrawer?.groupId ?? jobGroupId;
                if (jobPositionDrawer?.name) {
                  setJobGroups((current) =>
                    current.map((group) =>
                      group.id === targetGroupId
                        ? {
                            ...group,
                            positions: group.positions.map((position) =>
                              position === jobPositionDrawer.name
                                ? jobPositionName
                                : position,
                            ),
                          }
                        : group,
                    ),
                  );
                  if (jobPosition === jobPositionDrawer.name) {
                    setJobPosition(jobPositionName);
                  }
                } else {
                  setJobGroups((current) =>
                    current.map((group) =>
                      group.id === targetGroupId
                        ? {
                            ...group,
                            positions: [...group.positions, jobPositionName],
                          }
                        : group,
                    ),
                  );
                  setJobGroupId(targetGroupId);
                  setJobPosition(jobPositionName);
                }
                setJobPositionDrawer(null);
                show("保存成功");
              }}
            >
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-drawer-form sk-job-form">
          <Field label="岗位名称">
            <SkInput
              placeholder="请输入岗位名称"
              value={jobPositionName}
              onChange={setJobPositionName}
            />
          </Field>
          <Field label="所属岗位组">
            <SkInput
              placeholder="请输入岗位组名称"
              value={
                jobGroups.find(
                  (group) =>
                    group.id === (jobPositionDrawer?.groupId ?? jobGroupId),
                )?.name ?? ""
              }
              disabled
              onChange={() => undefined}
            />
          </Field>
        </div>
      </SkDrawer>

      <SkModal
        open={jobImportOpen}
        title="批量导入岗位"
        width={600}
        className="sk-import-modal sk-job-import"
        onClose={() => setJobImportOpen(false)}
        footer={
          <div className="sk-import-footer">
            <SkButton onClick={() => show("模板下载")}>模板下载</SkButton>
            <div className="sk-import-actions">
              <SkButton onClick={() => setJobImportOpen(false)}>取 消</SkButton>
              <SkButton
                variant="primary"
                onClick={() => {
                  setJobImportOpen(false);
                  show("导入成功");
                }}
              >
                确 认
              </SkButton>
            </div>
          </div>
        }
      >
        <div className="sk-job-import-alert">
          <span className="sk-job-import-alert-icon">i</span>
          单次最多导入200条数据
        </div>
        <label className="sk-import-drop">
          <input type="file" accept=".xlsx" hidden />
          <svg className="sk-import-icon" viewBox="0 0 1024 1024" fill="currentColor" aria-hidden>
            <path d="M885.2 446.3l-.2-.8-112.2-285.1c-5-16.1-19.9-27.2-36.8-27.2H281.2c-17 0-32.1 11.3-36.9 27.6L139.4 443l-.3.7-.2.8c-1.3 4.9-1.7 9.9-1 14.8-.1 1.6-.2 3.2-.2 4.8V830a60.9 60.9 0 0060.8 60.8h627.2c33.5 0 60.8-27.3 60.9-60.8V464.1c0-1.3 0-2.6-.1-3.7.4-4.9 0-9.6-1.3-14.1zM512 623.9l-79.1-79.1h46.4V368h65.4v176.8h46.4L512 623.9zM840.8 464.1l-.1 1.3v364.4H183.3V465.4c0-.4-.1-.9-.1-1.3h145.2V341.3h367.2v122.8h145.2z" />
          </svg>
          <div className="sk-import-main">点击或将文件拖拽到这里上传</div>
          <div className="sk-import-sub">支持扩展名: .xlsx</div>
        </label>
      </SkModal>

      <SkConfirm
        open={jobConfirm !== null}
        title="确认删除"
        content={
          jobConfirm?.type === "group"
            ? "注意岗位组删除后不可恢复"
            : "注意岗位删除后不可恢复"
        }
        onCancel={() => setJobConfirm(null)}
        onOk={() => {
          if (jobConfirm) {
            if (jobConfirm.type === "group") {
              setJobGroups((current) =>
                current.filter((group) => group.id !== jobConfirm.groupId),
              );
            } else {
              setJobGroups((current) =>
                current.map((group) =>
                  group.id === jobConfirm.groupId
                    ? {
                        ...group,
                        positions: group.positions.filter(
                          (position) => position !== jobConfirm.name,
                        ),
                      }
                    : group,
                ),
              );
            }
          }
          setJobConfirm(null);
          show("删除成功");
        }}
      />

      <SkModal
        open={resetPwdFor !== null}
        title="重置密码"
        width={600}
        className="sk-reset-modal"
        onClose={() => setResetPwdFor(null)}
        footer={
          <>
            <SkButton onClick={() => setResetPwdFor(null)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                setResetPwdFor(null);
                show(`已重置 ${resetPwdFor?.name ?? ""} 的登录密码`);
              }}
            >
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-reset-form">
          <div className="sk-reset-label">
            <span className="sk-required-mark">*</span>
            重置后，密码将立即生效。
          </div>
          <p className="sk-reset-hint">
            密码需为 8-16 位字符，同时需包含字母、数字和字符。
          </p>
          <div className="sk-password-input">
            <SkInput
              type={showResetPwd ? "text" : "password"}
              placeholder="请输入长度大于8位的安全密码"
              value={resetPwd}
              onChange={setResetPwd}
            />
            <button
              type="button"
              className="sk-password-eye"
              aria-label="显示密码"
              onClick={() => setShowResetPwd((current) => !current)}
            >
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d="M942.3 469.7C854.1 321.2 697.8 228 512 228S169.9 321.2 81.7 469.7a64.7 64.7 0 000 68.6C169.9 686.8 326.2 780 512 780s342.1-93.2 430.3-241.7a64.7 64.7 0 000-68.6zM512 706c-155.5 0-292.2-78.7-371.9-194C219.8 396.7 356.5 318 512 318s292.2 78.7 371.9 194C804.2 627.3 667.5 706 512 706z" />
                <path d="M512 378a134 134 0 100 268 134 134 0 000-268zm0 204a70 70 0 110-140 70 70 0 010 140z" />
              </svg>
            </button>
          </div>
        </div>
      </SkModal>

      <SkDrawer
        open={buildingFor !== null}
        title="楼宇权限"
        width={600}
        className="sk-building-drawer"
        onClose={() => {
          setBuildingFor(null);
          setBuildingEdit(false);
          setBuildingChecked([]);
        }}
      >
        <div className="sk-collapse-block">
          <div className="sk-collapse-head">
            <span className="sk-collapse-arrow">⌄</span>
            所处部门的权限
          </div>
          <div className="sk-collapse-body">
            <div className="sk-building-tree">
              <div className="sk-building-row">
                <span className="sk-building-caret">⌄</span>
                <span>智慧园区</span>
              </div>
              <div className="sk-building-row is-child">
                <span>宿舍楼01</span>
              </div>
              <div className="sk-building-row">
                <span className="sk-building-caret">⌄</span>
                <span>测试项目</span>
              </div>
              <div className="sk-building-row is-child">
                <span>测试楼宇</span>
              </div>
            </div>
          </div>
        </div>
        <div className="sk-collapse-block">
          <div className="sk-collapse-head">
            <span className="sk-collapse-arrow">⌄</span>
            实际楼宇权限
          </div>
          <div className="sk-collapse-body">
            <div className="sk-building-alert">
              <span className="sk-building-alert-icon">i</span>
              当前同部门权限，编辑后将自定义权限
            </div>
            {!buildingEdit ? (
              <SkButton
                variant="outline"
                onClick={() => {
                  setBuildingChecked([]);
                  setBuildingEdit(true);
                }}
              >
                编辑权限
              </SkButton>
            ) : (
              <>
                <div className="sk-building-pick">请勾选编辑权限：</div>
                <div className="sk-building-tree is-check">
                  {[
                    { name: "智慧园区", child: false },
                    { name: "宿舍楼01", child: true },
                    { name: "测试项目", child: false },
                    { name: "测试楼宇", child: true },
                  ].map((row) => (
                    <div
                      key={row.name}
                      className={`sk-building-row${
                        row.child ? " is-child" : ""
                      }`}
                    >
                      <CheckCell
                        checked={buildingChecked.includes(row.name)}
                        onChange={() =>
                          setBuildingChecked((current) =>
                            current.includes(row.name)
                              ? current.filter((item) => item !== row.name)
                              : [...current, row.name],
                          )
                        }
                      />
                      <span>{row.name}</span>
                    </div>
                  ))}
                </div>
                <div className="sk-building-actions">
                  <SkButton onClick={() => setBuildingEdit(false)}>取 消</SkButton>
                  <SkButton
                    variant="primary"
                    onClick={() => {
                      setBuildingEdit(false);
                      show("保存成功");
                    }}
                  >
                    保 存
                  </SkButton>
                </div>
              </>
            )}
          </div>
        </div>
      </SkDrawer>

      <SkDrawer
        open={transferFor !== null}
        title="转移资源"
        width={800}
        className="sk-transfer-drawer"
        onClose={() => setTransferFor(null)}
        footer={
          <>
            <SkButton onClick={() => setTransferFor(null)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                setTransferFor(null);
                show("资源转移成功");
              }}
            >
              转移资源
            </SkButton>
          </>
        }
      >
        {transferFor ? <MemberSummary member={transferFor} /> : null}
        <div className="sk-transfer-section">选择要转移的资源</div>
        <div className="sk-transfer-grid">
          {TRANSFER_RESOURCES.map((name) => (
            <label
              key={name}
              className="sk-transfer-check"
              onClick={(event) => {
                event.preventDefault();
                setTransferSelected((current) =>
                  current.includes(name)
                    ? current.filter((item) => item !== name)
                    : [...current, name],
                );
              }}
            >
              <CheckCell
                checked={transferSelected.includes(name)}
                onChange={() => undefined}
              />
              <span>{name}</span>
            </label>
          ))}
        </div>
        <div className="sk-transfer-section">设置资源接收人</div>
        <SkTable
          columns={[
            { key: "resource", title: "资源", width: 96 },
            { key: "desc", title: "描述" },
            { key: "count", title: "数量", width: 60 },
            { key: "receiver", title: "接收方", width: 80 },
          ]}
          rows={[]}
          className="sk-table-transfer"
        />
      </SkDrawer>

      <SkDrawer
        open={leaveFor !== null}
        title="操作离职"
        width={800}
        className="sk-leave-drawer"
        onClose={() => setLeaveFor(null)}
        footer={
          <>
            <SkButton onClick={() => setLeaveFor(null)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (leaveFor) {
                  setMembers((current) =>
                    current.filter((member) => member.id !== leaveFor.id),
                  );
                  show("操作成功");
                }
                setLeaveFor(null);
              }}
            >
              离 职
            </SkButton>
          </>
        }
      >
        {leaveFor ? <MemberSummary member={leaveFor} /> : null}
        <div className="sk-transfer-section">设置资源接收人</div>
        <SkTable
          columns={[
            { key: "resource", title: "资源", width: 96 },
            { key: "desc", title: "描述" },
            { key: "count", title: "数量", width: 60 },
            { key: "receiver", title: "接收方", width: 80 },
          ]}
          rows={LEAVE_RESOURCES.map((row) => [
            row.name,
            <span key="d" className="sk-leave-desc">
              {row.desc}
            </span>,
            "0 件",
            "",
          ])}
          className="sk-table-leave"
        />
      </SkDrawer>

      <SkConfirm
        open={suspendFor !== null}
        content="确定要暂停账号吗？"
        okText="确 定"
        onCancel={() => setSuspendFor(null)}
        onOk={() => {
          setSuspendFor(null);
          show("已暂停账号");
        }}
      />

      {node}
    </div>
  );
}

/* 06 角色管理 ------------------------------------------------------------- */

type RoleMember = {
  id: number;
  name: string;
  phone: string;
  no: string;
  dept: string;
  creator?: boolean;
};

type Role = {
  id: number;
  name: string;
  system: boolean;
  members: RoleMember[];
};

const INITIAL_ROLES: Role[] = [
  {
    id: 1,
    name: "超级管理员",
    system: true,
    members: [
      {
        id: 1,
        name: "王",
        phone: "+86 155****6033",
        no: "1",
        dept: "大连华安物业管理有限公司、维修组",
        creator: true,
      },
    ],
  },
  {
    id: 2,
    name: "使用人员",
    system: false,
    members: [
      {
        id: 2,
        name: "李保洁",
        phone: "+86 139****0001",
        no: "2",
        dept: "保洁组",
      },
    ],
  },
];

/* Width ratios measured from the source table (checkbox column is fixed). */
const ROLE_MEMBER_RATIOS = [0.18195, 0.22271, 0.08443, 0.39301, 0.1179];

const USER_ICON_PATH =
  "M858.5 763.6a374 374 0 00-80.6-119.5 375.63 375.63 0 00-119.5-80.6c-.4-.2-.8-.3-1.2-.5C719.5 518 760 444.7 760 362c0-137-111-248-248-248S264 225 264 362c0 82.7 40.5 156 102.8 201.1-.4.2-.8.3-1.2.5-44.8 18.9-85 46-119.5 80.6a375.63 375.63 0 00-80.6 119.5A371.7 371.7 0 00136 901.8a8 8 0 008 8.2h60c4.4 0 7.9-3.5 8-7.8 2-77.2 33-149.5 87.8-204.3 56.7-56.7 132-87.9 212.2-87.9s155.5 31.2 212.2 87.9C779 752.7 810 825 812 902.2c.1 4.4 3.6 7.8 8 7.8h60a8 8 0 008-8.2c-1-47.8-10.9-94.3-29.5-138.2zM512 534c-45.9 0-89.1-17.9-121.6-50.4S340 407.9 340 362c0-45.9 17.9-89.1 50.4-121.6S466.1 190 512 190s89.1 17.9 121.6 50.4S684 316.1 684 362c0 45.9-17.9 89.1-50.4 121.6S557.9 534 512 534z";

const TEAM_ICON_PATH =
  "M824.2 699.9a301.55 301.55 0 00-86.4-60.4C783.1 602.8 812 546.8 812 484c0-110.8-92.4-201.7-203.2-200-109.1 1.7-197 90.6-197 200 0 62.8 29 118.8 74.2 155.5a300.95 300.95 0 00-86.4 60.4C345 754.6 314 826.8 312 903.8a8 8 0 008 8.2h56c4.3 0 7.9-3.4 8-7.7 1.9-58 25.4-112.3 66.7-153.5A226.62 226.62 0 01612 684c60.9 0 118.2 23.7 161.3 66.8C814.5 792 838 846.3 840 904.3c.1 4.3 3.7 7.7 8 7.7h56a8 8 0 008-8.2c-2-77-33-149.2-87.8-203.9zM612 612c-34.2 0-66.4-13.3-90.5-37.5a126.86 126.86 0 01-37.5-91.8c.3-32.8 13.4-64.5 36.3-88 24-24.6 56.1-38.3 90.4-38.7 33.9-.3 66.8 12.9 91 36.6 24.8 24.3 38.4 56.8 38.4 91.4 0 34.2-13.3 66.3-37.5 90.5A127.3 127.3 0 01612 612zM361.5 510.4c-.9-8.7-1.4-17.5-1.4-26.4 0-15.9 1.5-31.4 4.3-46.5.7-3.6-1.2-7.3-4.5-8.8-13.6-6.1-26.1-14.5-36.9-25.1a127.54 127.54 0 01-38.7-95.4c.9-32.1 13.8-62.6 36.3-85.6 24.7-25.3 57.9-39.1 93.2-38.7 31.9.3 62.7 12.6 86 34.4 7.9 7.4 14.7 15.6 20.4 24.4 2 3.1 5.9 4.4 9.3 3.2 17.6-6.1 36.2-10.4 55.3-12.4 5.6-.6 8.8-6.6 6.3-11.6-32.5-64.3-98.9-108.7-175.7-109.9-110.9-1.7-203.3 89.2-203.3 199.9 0 62.8 28.9 118.8 74.2 155.5-31.8 14.7-61.1 35-86.5 60.4-54.8 54.7-85.8 126.9-87.8 204a8 8 0 008 8.2h56.1c4.3 0 7.9-3.4 8-7.7 1.9-58 25.4-112.3 66.7-153.5 29.4-29.4 65.4-49.8 104.7-59.7 3.9-1 6.5-4.7 6-8.7z";

const ELLIPSIS_ICON_PATH =
  "M456 231a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0zm0 280a56 56 0 10112 0 56 56 0 10-112 0z";

const EDIT_ICON_PATH =
  "M355.9 534.9L354 653.8c-.1 8.9 7.1 16.2 16 16.2h.4l118-2.9c2-.1 4-.9 5.4-2.3l415.9-415c3.1-3.1 3.1-8.2 0-11.3L785.4 114.3c-1.6-1.6-3.6-2.3-5.7-2.3s-4.1.8-5.7 2.3l-415.8 415a8.3 8.3 0 00-2.3 5.6zm63.5 23.6L779.7 199l45.2 45.1-360.5 359.7-45.7 1.1.7-46.4z";

const EDIT_FRAME_PATH =
  "M904 512h-56c-4.4 0-8 3.6-8 8v320H184V184h320c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V520c0-4.4-3.6-8-8-8z";

const DELETE_ICON_PATH =
  "M360 184h-8c4.4 0 8-3.6 8-8v8h304v-8c0 4.4 3.6 8 8 8h-8v72h72v-80c0-35.3-28.7-64-64-64H352c-35.3 0-64 28.7-64 64v80h72v-72zm504 72H160c-17.7 0-32 14.3-32 32v32c0 4.4 3.6 8 8 8h60.4l24.7 523c1.6 34.1 29.8 61 63.9 61h454c34.2 0 62.3-26.8 63.9-61l24.7-523H888c4.4 0 8-3.6 8-8v-32c0-17.7-14.3-32-32-32zM731.3 840H292.7l-24.2-512h487l-24.2 512z";

function PermissionBranch({
  node,
  depth,
  expanded,
  checked,
  onToggleExpand,
  onToggleCheck,
}: {
  node: PermissionNode;
  depth: number;
  expanded: Set<string>;
  checked: Set<string>;
  onToggleExpand: (key: string) => void;
  onToggleCheck: (node: PermissionNode, next: boolean) => void;
}) {
  const checkedCount = node.leaves.reduce(
    (count, key) => (checked.has(key) ? count + 1 : count),
    0,
  );
  const allChecked = node.leaves.length > 0 && checkedCount === node.leaves.length;
  const partiallyChecked = checkedCount > 0 && !allChecked;
  const open = expanded.has(node.key);
  const rowDepth = Math.min(depth, 2);

  return (
    <>
      <div className={`sk-perm-row sk-perm-depth-${rowDepth}`} style={{ paddingLeft: depth * 24 }}>
        {node.children.length ? (
          <button
            type="button"
            className={`sk-perm-switcher${open ? " is-open" : ""}`}
            aria-label={open ? "收起" : "展开"}
            onClick={() => onToggleExpand(node.key)}
          >
            <CaretRightIcon />
          </button>
        ) : (
          <span className="sk-perm-switcher is-empty" />
        )}
        <CheckCell
          checked={allChecked}
          indeterminate={partiallyChecked}
          onChange={() => onToggleCheck(node, !allChecked)}
        />
        <span className="sk-perm-title">{node.title}</span>
      </div>
      {open
        ? node.children.map((child) => (
            <PermissionBranch
              key={child.key}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              checked={checked}
              onToggleExpand={onToggleExpand}
              onToggleCheck={onToggleCheck}
            />
          ))
        : null}
    </>
  );
}

export function RolesPage() {
  const [roles, setRoles] = useState<Role[]>(INITIAL_ROLES);
  const [selectedRoleId, setSelectedRoleId] = useState(1);
  const [keyword, setKeyword] = useState("");
  const [selected, setSelected] = useState<number[]>([]);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingRoleId, setEditingRoleId] = useState<number | null>(null);
  const [roleName, setRoleName] = useState("");
  const [roleDesc, setRoleDesc] = useState("");
  const [roleDefault, setRoleDefault] = useState(false);
  const [readonly, setReadonly] = useState(false);
  const [permChecked, setPermChecked] = useState<Set<string>>(new Set());
  const [permExpanded, setPermExpanded] = useState<Set<string>>(new Set());
  const [pickerOpen, setPickerOpen] = useState(false);
  const [pickerSelected, setPickerSelected] = useState<string[]>([]);
  const [transferOpen, setTransferOpen] = useState(false);
  const [transferTarget, setTransferTarget] = useState("");
  const [removeRole, setRemoveRole] = useState<Role | null>(null);
  const { show, node } = useSkMessage();
  const layoutRef = useRef<HTMLDivElement | null>(null);
  const [tableWidth, setTableWidth] = useState(900);

  useEffect(() => {
    const element = layoutRef.current;
    if (!element) return;
    const update = () => {
      const next = element.clientWidth - 310;
      if (next > 0) setTableWidth(next);
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const memberBase = Math.max(0, tableWidth - 50);
  const memberWidths: number[] = [];
  let consumedWidth = 0;
  ROLE_MEMBER_RATIOS.forEach((ratio, index) => {
    if (index === ROLE_MEMBER_RATIOS.length - 1) {
      memberWidths.push(memberBase - consumedWidth);
      return;
    }
    const width = Math.round(memberBase * ratio);
    memberWidths.push(width);
    consumedWidth += width;
  });

  const role = roles.find((item) => item.id === selectedRoleId) ?? roles[0];
  const filteredMembers = role.members.filter(
    (member) => !keyword || member.name.includes(keyword),
  );
  const pageCount = Math.max(1, Math.ceil(filteredMembers.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageRows = filteredMembers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize,
  );

  const addRole = () => {
    if (!roleName.trim()) {
      show("请输入角色名称");
      return;
    }
    if (editingRoleId !== null) {
      setRoles((current) =>
        current.map((item) =>
          item.id === editingRoleId ? { ...item, name: roleName } : item,
        ),
      );
      setDrawerOpen(false);
      show("保存成功");
      return;
    }
    const next: Role = {
      id: Date.now(),
      name: roleName,
      system: false,
      members: [],
    };
    setRoles((current) => [...current, next]);
    setSelectedRoleId(next.id);
    setDrawerOpen(false);
    setRoleName("");
    setRoleDesc("");
    setRoleDefault(false);
    setReadonly(false);
    setPermChecked(new Set());
    setPermExpanded(new Set());
    show("新增成功");
  };

  const openCreateRole = () => {
    setEditingRoleId(null);
    setRoleName("");
    setRoleDesc("");
    setRoleDefault(false);
    setReadonly(false);
    setPermChecked(new Set());
    setPermExpanded(new Set());
    setDrawerOpen(true);
  };

  const openEditRole = (target: Role) => {
    setEditingRoleId(target.id);
    setRoleName(target.name);
    setRoleDesc("");
    setRoleDefault(false);
    setReadonly(true);
    setPermChecked(new Set());
    setPermExpanded(new Set());
    setDrawerOpen(true);
  };

  const togglePermExpand = (key: string) => {
    setPermExpanded((current) => {
      const next = new Set(current);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const togglePermCheck = (node: PermissionNode, next: boolean) => {
    setPermChecked((current) => {
      const updated = new Set(current);
      node.leaves.forEach((key) => {
        if (next) updated.add(key);
        else updated.delete(key);
      });
      return updated;
    });
  };

  const allPermissionsChecked =
    PERMISSION_LEAVES.length > 0 &&
    PERMISSION_LEAVES.every((key) => permChecked.has(key));

  const toggleAllPermissions = (next: boolean) => {
    setPermChecked(next ? new Set(PERMISSION_LEAVES) : new Set());
  };

  const removeMember = (memberId: number) => {
    setRoles((current) =>
      current.map((item) =>
        item.id === role.id
          ? { ...item, members: item.members.filter((member) => member.id !== memberId) }
          : item,
      ),
    );
    setSelected([]);
    show("移除成功");
  };

  const addMembers = () => {
    const next = ALL_USERS.filter(
      (person) =>
        pickerSelected.includes(person.name) &&
        !role.members.some((member) => member.name === person.name),
    ).map((person, index) => ({
      id: Date.now() + index,
      name: person.name,
      phone: person.phone,
      no: person.no,
      dept: person.dept,
    }));
    setRoles((current) =>
      current.map((item) =>
        item.id === role.id ? { ...item, members: [...item.members, ...next] } : item,
      ),
    );
    setPickerSelected([]);
    setPickerOpen(false);
    show("添加成功");
  };

  const removeMembers = () => {
    setRoles((current) =>
      current.map((item) =>
        item.id === role.id
          ? { ...item, members: item.members.filter((member) => !selected.includes(member.id)) }
          : item,
      ),
    );
    setSelected([]);
    show("移除成功");
  };

  const transferMembers = () => {
    if (!transferTarget) {
      show("请选择转移角色");
      return;
    }
    const target = roles.find((item) => item.name === transferTarget);
    if (!target) return;
    const moving = role.members.filter((member) => selected.includes(member.id));
    setRoles((current) =>
      current.map((item) => {
        if (item.id === role.id) {
          return {
            ...item,
            members: item.members.filter((member) => !selected.includes(member.id)),
          };
        }
        if (item.id === target.id) {
          const additions = moving.filter(
            (member) => !item.members.some((existing) => existing.name === member.name),
          );
          return { ...item, members: [...item.members, ...additions] };
        }
        return item;
      }),
    );
    setSelected([]);
    setTransferOpen(false);
    setTransferTarget("");
    show("转移成功");
  };

  return (
    <div className="sk-page sk-roles-page">
      <div className="sk-roles-layout" ref={layoutRef}>
        <SkCard className="sk-roles-side">
          {roles.map((item) => (
            <div
              key={item.id}
              className={`sk-role-item${item.id === role.id ? " is-active" : ""}`}
              onClick={() => {
                setSelectedRoleId(item.id);
                setSelected([]);
                setPage(1);
              }}
            >
              <svg
                className="sk-role-icon"
                viewBox="64 64 896 896"
                fill="currentColor"
                aria-hidden
              >
                <path d={USER_ICON_PATH} />
              </svg>
              <span>{item.name}</span>
              {item.system ? (
                <span className="sk-role-tag">系统角色</span>
              ) : (
                <MoreMenu
                  label={
                    <svg
                      className="sk-role-more-icon"
                      viewBox="64 64 896 896"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={ELLIPSIS_ICON_PATH} />
                    </svg>
                  }
                  buttonVariant="text"
                  className="sk-role-more"
                  showCaret={false}
                  menuWidth={90}
                  menuClassName="sk-role-menu"
                  items={[
                    {
                      label: "编辑角色",
                      tone: "primary",
                      onClick: () => openEditRole(item),
                    },
                    {
                      label: "删除角色",
                      tone: "danger",
                      onClick: () => setRemoveRole(item),
                    },
                  ]}
                />
              )}
            </div>
          ))}
          <div className="sk-roles-add">
            <SkButton
              variant="outline"
              className="sk-roles-add-btn"
              onClick={openCreateRole}
            >
              新增角色
            </SkButton>
          </div>
        </SkCard>
        <SkCard className="sk-roles-main">
          <div className="sk-roles-title-row">
            <span className="sk-roles-title-bar" />
            <strong>{role.name}</strong>
            <svg
              className="sk-roles-count-icon"
              viewBox="64 64 896 896"
              fill="currentColor"
              aria-hidden
            >
              <path d={TEAM_ICON_PATH} />
            </svg>
            <span className="sk-roles-count">{role.members.length}</span>
            {!role.system ? (
              <div className="sk-roles-head-actions">
                <SkButton
                  variant="outline"
                  className="sk-roles-edit-btn"
                  onClick={() => openEditRole(role)}
                >
                  <svg
                    className="sk-btn-icon"
                    viewBox="64 64 896 896"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d={EDIT_FRAME_PATH} />
                    <path d={EDIT_ICON_PATH} />
                  </svg>
                  编辑角色
                </SkButton>
                <SkButton
                  variant="outline"
                  className="sk-roles-delete-btn"
                  onClick={() => setRemoveRole(role)}
                >
                  <svg
                    className="sk-btn-icon"
                    viewBox="64 64 896 896"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d={DELETE_ICON_PATH} />
                  </svg>
                  删除角色
                </SkButton>
              </div>
            ) : null}
          </div>
          <div className="sk-roles-filter-row">
            <div className="sk-role-search">
              <SkInput placeholder="搜索成员姓名" value={keyword} onChange={setKeyword} />
              <button type="button" className="sk-role-search-btn" aria-label="search">
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M909.6 854.5L649.9 594.8C690.2 542.7 712 479.7 712 412c0-165.4-134.6-300-300-300S112 246.6 112 412s134.6 300 300 300c67.7 0 130.7-21.8 182.8-62.1l259.7 259.7a35.14 35.14 0 0049.5 0zM412 652c-132.5 0-240-107.5-240-240s107.5-240 240-240 240 107.5 240 240-107.5 240-240 240z" />
                </svg>
              </button>
            </div>
            <span className="sk-inline-spacer" />
            <div className="sk-roles-actions">
              <SkButton variant="primary" onClick={() => setPickerOpen(true)}>
                添加成员
              </SkButton>
              <SkButton disabled={selected.length === 0} onClick={removeMembers}>
                移除成员
              </SkButton>
            </div>
          </div>
          <SkTable
            columns={[
              {
                key: "check",
                title: (
                  <CheckCell
                    checked={
                      pageRows.length > 0 &&
                      pageRows.every((member) => selected.includes(member.id))
                    }
                    disabled={
                      pageRows.length === 0 ||
                      pageRows.every((member) => member.creator)
                    }
                    onChange={() => {
                      const ids = pageRows
                        .filter((member) => !member.creator)
                        .map((member) => member.id);
                      const all = ids.every((id) => selected.includes(id));
                      setSelected((current) =>
                        all
                          ? current.filter((id) => !ids.includes(id))
                          : Array.from(new Set([...current, ...ids])),
                      );
                    }}
                  />
                ),
                width: 50,
                align: "center",
              },
              { key: "name", title: "姓名", width: memberWidths[0] },
              { key: "phone", title: "电话", width: memberWidths[1] },
              { key: "no", title: "工号", width: memberWidths[2] },
              { key: "dept", title: "所属部门", width: memberWidths[3] },
              { key: "op", title: "操作", width: memberWidths[4] },
            ]}
            className="sk-table-roles"
            rowClassName={(index) =>
              pageRows[index] && selected.includes(pageRows[index].id) ? "sk-row-selected" : ""
            }
            rows={pageRows.map((member) => [
              <CheckCell
                key="c"
                checked={selected.includes(member.id)}
                disabled={member.creator}
                onChange={() =>
                  setSelected((current) =>
                    current.includes(member.id)
                      ? current.filter((id) => id !== member.id)
                      : [...current, member.id],
                  )
                }
              />,
              <span key="n">
                {member.name}
                {member.creator ? <span className="sk-role-tag is-green">创建人</span> : null}
              </span>,
              member.phone,
              member.no,
              member.dept,
              role.system ? (
                <SkActionLink
                  key="op"
                  onClick={() => {
                    setSelected([member.id]);
                    setTransferOpen(true);
                  }}
                >
                  转移
                </SkActionLink>
              ) : (
                <SkActionLink
                  key="op"
                  danger
                  onClick={() => removeMember(member.id)}
                >
                  移除
                </SkActionLink>
              ),
            ])}
          />
          <SkPagination
            total={filteredMembers.length}
            page={currentPage}
            pageSize={pageSize}
            showTotal={false}
            onPageChange={(next) => setPage(next)}
            onPageSizeChange={(size) => {
              setPageSize(size);
              setPage(1);
            }}
          />
        </SkCard>
      </div>

      <SkDrawer
        open={drawerOpen}
        title={editingRoleId !== null ? "编辑角色" : "添加角色"}
        width={1000}
        className="sk-role-drawer"
        onClose={() => setDrawerOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setDrawerOpen(false)}>取 消</SkButton>
            <SkButton variant="primary" onClick={addRole}>
              保 存
            </SkButton>
          </>
        }
      >
        <div className="sk-role-form">
          <div className="sk-role-field">
            <label className="sk-role-label">
              <span className="sk-role-required">*</span>角色名称
            </label>
            <SkInput placeholder="请输入角色名称" value={roleName} onChange={setRoleName} />
          </div>
          <div className="sk-role-field">
            <label className="sk-role-label">角色描述</label>
            <SkInput placeholder="请输入角色描述" value={roleDesc} onChange={setRoleDesc} />
          </div>
          <div className="sk-role-field">
            <label className="sk-role-label">
              默认角色
              <HelpTip text="默认角色说明" />
            </label>
            <SkSwitch checked={roleDefault} onChange={setRoleDefault} />
          </div>
          <div className="sk-role-perm">
            <div className="sk-role-perm-head">
              <span className="sk-role-label">
                角色权限
                <HelpTip text="角色权限说明" />
              </span>
              <div className="sk-role-perm-options">
                <SkCheckbox
                  label="只读"
                  checked={readonly}
                  onChange={setReadonly}
                  className="sk-role-readonly"
                />
                <HelpTip text="只读权限说明" />
                <SkCheckbox
                  label="全选"
                  checked={allPermissionsChecked}
                  onChange={toggleAllPermissions}
                />
              </div>
            </div>
            <div className="sk-perm-tree">
              {PERMISSION_TREE.map((node) => (
                <PermissionBranch
                  key={node.key}
                  node={node}
                  depth={0}
                  expanded={permExpanded}
                  checked={permChecked}
                  onToggleExpand={togglePermExpand}
                  onToggleCheck={togglePermCheck}
                />
              ))}
            </div>
          </div>
        </div>
      </SkDrawer>

      <PickerModal
        open={pickerOpen}
        title="请选择成员"
        exclude={role.members.map((member) => member.name)}
        selected={pickerSelected}
        onChange={setPickerSelected}
        onClose={() => setPickerOpen(false)}
        onOk={addMembers}
      />

      <SkModal
        open={transferOpen}
        title="转移成员"
        width={440}
        onClose={() => setTransferOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setTransferOpen(false)}>取 消</SkButton>
            <SkButton variant="primary" onClick={transferMembers}>
              确 定
            </SkButton>
          </>
        }
      >
        <Field label="转移至角色" required>
          <SkSelect
            placeholder="请选择角色"
            value={transferTarget}
            options={roles.filter((item) => item.id !== role.id).map((item) => item.name)}
            onChange={setTransferTarget}
          />
        </Field>
      </SkModal>

      <SkConfirm
        open={removeRole !== null}
        content={`确定删除角色“${removeRole?.name ?? ""}”吗？`}
        danger
        onCancel={() => setRemoveRole(null)}
        onOk={() => {
          if (removeRole) {
            setRoles((current) => current.filter((item) => item.id !== removeRole.id));
            if (selectedRoleId === removeRole.id) setSelectedRoleId(roles[0].id);
            show("删除成功");
          }
          setRemoveRole(null);
        }}
      />
      {node}
    </div>
  );
}

/* 07 菜单管理 ------------------------------------------------------------- */

const DEFAULT_MENUS = [
  "数据中心",
  "资产管理",
  "资源管理",
  "招商管理",
  "客商管理",
  "租赁管理",
  "业务财务",
  "运营管理",
  "成本管理",
  "物业管理",
  "行政办公",
  "智慧物联",
];

const DEFAULT_MENU_TREE = DEFAULT_MENUS.map((name) => {
  const node = PERMISSION_TREE.find((item) => item.title === name);
  return {
    name,
    children: node ? node.children.map((child) => child.title) : [],
  };
});

const MENU_CARET_PATH =
  "M715.8 493.5L335 165.1c-14.2-12.2-35-1.2-35 18.5v656.8c0 19.7 20.8 30.7 35 18.5l380.8-328.4c10.9-9.4 10.9-27.6 0-37z";

const MENU_DRAG_PATH =
  "M909.3 506.3L781.7 405.6a7.23 7.23 0 00-11.7 5.7V476H548V254h64.8c6 0 9.4-7 5.7-11.7L517.7 114.7a7.14 7.14 0 00-11.3 0L405.6 242.3a7.23 7.23 0 005.7 11.7H476v222H254v-64.8c0-6-7-9.4-11.7-5.7L114.7 506.3a7.14 7.14 0 000 11.3l127.5 100.8c4.7 3.7 11.7.4 11.7-5.7V548h222v222h-64.8c-6 0-9.4 7-5.7 11.7l100.8 127.5c2.9 3.7 8.5 3.7 11.3 0l100.8-127.5c3.7-4.7.4-11.7-5.7-11.7H548V548h222v64.8c0 6 7 9.4 11.7 5.7l127.5-100.8a7.3 7.3 0 00.1-11.4z";

const MENU_SWAP_PATH =
  "M847.9 592H152c-4.4 0-8 3.6-8 8v60c0 4.4 3.6 8 8 8h605.2L612.9 851c-4.1 5.2-.4 13 6.3 13h72.5c4.9 0 9.5-2.2 12.6-6.1l168.8-214.1c16.5-21 1.6-51.8-25.2-51.8zM872 356H266.8l144.3-183c4.1-5.2.4-13-6.3-13h-72.5c-4.9 0-9.5 2.2-12.6 6.1L150.9 380.2c-16.5 21-1.6 51.8 25.1 51.8h696c4.4 0 8-3.6 8-8v-60c0-4.4-3.6-8-8-8z";

const MENU_RELOAD_PATH =
  "M909.1 209.3l-56.4 44.1C775.8 155.1 656.2 92 521.9 92 290 92 102.3 279.5 102 511.5 101.7 743.7 289.8 932 521.9 932c181.3 0 335.8-115 394.6-276.1 1.5-4.2-.7-8.9-4.9-10.3l-56.7-19.5a8 8 0 00-10.1 4.8c-1.8 5-3.8 10-5.9 14.9-17.3 41-42.1 77.8-73.7 109.4A344.77 344.77 0 01655.9 829c-42.3 17.9-87.4 27-133.8 27-46.5 0-91.5-9.1-133.8-27A341.5 341.5 0 01279 755.2a342.16 342.16 0 01-73.7-109.4c-17.9-42.4-27-87.4-27-133.9s9.1-91.5 27-133.9c17.3-41 42.1-77.8 73.7-109.4 31.6-31.6 68.4-56.4 109.3-73.8 42.3-17.9 87.4-27 133.8-27 46.5 0 91.5 9.1 133.8 27a341.5 341.5 0 01109.3 73.8c9.9 9.9 19.2 20.4 27.8 31.4l-60.2 47a8 8 0 003 14.1l175.6 43c5 1.2 9.9-2.6 9.9-7.7l.8-180.9c-.1-6.6-7.8-10.3-13-6.2z";

const MENU_CLEAR_PATH =
  "M899.1 869.6l-53-305.6H864c14.4 0 26-11.6 26-26V346c0-14.4-11.6-26-26-26H618V138c0-14.4-11.6-26-26-26H432c-14.4 0-26 11.6-26 26v182H160c-14.4 0-26 11.6-26 26v192c0 14.4 11.6 26 26 26h17.9l-53 305.6a25.95 25.95 0 0025.6 30.4h723c1.5 0 3-.1 4.4-.4a25.88 25.88 0 0021.2-30zM204 390h272V182h72v208h272v104H204V390zm468 440V674c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v156H416V674c0-4.4-3.6-8-8-8h-48c-4.4 0-8 3.6-8 8v156H202.8l45.1-260H776l45.1 260H672z";

const MENU_CONTAINER_PATH =
  "M832 64H192c-17.7 0-32 14.3-32 32v832c0 17.7 14.3 32 32 32h640c17.7 0 32-14.3 32-32V96c0-17.7-14.3-32-32-32zm-40 824H232V687h97.9c11.6 32.8 32 62.3 59.1 84.7 34.5 28.5 78.2 44.3 123 44.3s88.5-15.7 123-44.3c27.1-22.4 47.5-51.9 59.1-84.7H792v-63H643.6l-5.2 24.7C626.4 708.5 573.2 752 512 752s-114.4-43.5-126.5-103.3l-5.2-24.7H232V136h560v752zM320 341h384c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H320c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8zm0 160h384c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H320c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8z";

const MENU_SAVE_PATH =
  "M893.3 293.3L730.7 130.7c-7.5-7.5-16.7-13-26.7-16V112H144c-17.7 0-32 14.3-32 32v736c0 17.7 14.3 32 32 32h736c17.7 0 32-14.3 32-32V338.5c0-17-6.7-33.2-18.7-45.2zM384 184h256v104H384V184zm456 656H184V184h136v136c0 17.7 14.3 32 32 32h320c17.7 0 32-14.3 32-32V205.8l136 136V840zM512 442c-79.5 0-144 64.5-144 144s64.5 144 144 144 144-64.5 144-144-64.5-144-144-144zm0 224c-44.2 0-80-35.8-80-80s35.8-80 80-80 80 35.8 80 80-35.8 80-80 80z";

const MENU_CLOSE_PATH =
  "M799.86 166.31c.02 0 .04.02.08.06l57.69 57.7c.04.03.05.05.06.08a.12.12 0 010 .06c0 .03-.02.05-.06.09L569.93 512l287.7 287.7c.04.04.05.06.06.09a.12.12 0 010 .07c0 .02-.02.04-.06.08l-57.7 57.69c-.03.04-.05.05-.07.06a.12.12 0 01-.07 0c-.03 0-.05-.02-.09-.06L512 569.93l-287.7 287.7c-.04.04-.06.05-.09.06a.12.12 0 01-.07 0c-.02 0-.04-.02-.08-.06l-57.69-57.7c-.04-.03-.05-.05-.06-.07a.12.12 0 010-.07c0-.03.02-.05.06-.09L454.07 512l-287.7-287.7c-.04-.04-.05-.06-.06-.09a.12.12 0 010-.07c0-.02.02-.04.06-.08l57.7-57.69c.03-.04.05-.05.07-.06a.12.12 0 01.07 0c.03 0 .05.02.09.06L512 454.07l287.7-287.7c.04-.04.06-.05.09-.06a.12.12 0 01.07 0z";

export function MenusPage() {
  const [alertVisible, setAlertVisible] = useState(true);
  const [customTop, setCustomTop] = useState<string[]>([]);
  const [customLeft, setCustomLeft] = useState<string[]>([]);
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const [dragOver, setDragOver] = useState<"top" | "left" | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [menuName, setMenuName] = useState("");
  const [menuIcon, setMenuIcon] = useState("");
  const [menuUrl, setMenuUrl] = useState("");
  const [menuSort, setMenuSort] = useState("");
  const [menuParent, setMenuParent] = useState("");
  const { show, node } = useSkMessage();

  const addMenu = (name: string, zone: "top" | "left" = "left") => {
    if (!name.trim()) return;
    if (zone === "top") {
      setCustomTop((current) => (current.includes(name) ? current : [...current, name]));
    } else {
      setCustomLeft((current) => (current.includes(name) ? current : [...current, name]));
    }
  };

  const removeChip = (zone: "top" | "left", name: string) => {
    if (zone === "top") setCustomTop((current) => current.filter((item) => item !== name));
    else setCustomLeft((current) => current.filter((item) => item !== name));
  };

  return (
    <div className="sk-page sk-menus-page">
      {alertVisible ? (
        <div className="sk-info-alert sk-menus-alert">
          <div className="sk-menus-alert-text">
            <div>
              在菜单管理中，企业可依据自身实际业务需求，灵活自定义菜单的名称以及其在界面中的显示位置。完成菜单的自定义设置后，在后续角色管理工作时，系统会以已自定义好的菜单架构为基础，为不同角色分配相应的菜单权限。
            </div>
            <div>
              三级菜单的布局受到限制，不可脱离其原本关联的二级菜单所在位置而进行单独拖动调整。
            </div>
          </div>
          <button
            type="button"
            className="sk-alert-close"
            aria-label="close"
            onClick={() => setAlertVisible(false)}
          >
            <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
              <path d={MENU_CLOSE_PATH} />
            </svg>
          </button>
        </div>
      ) : null}
      <div className="sk-menus-layout">
        <SkCard className="sk-menus-side">
          <div className="sk-menu-side-title">默认菜单</div>
          <div className="sk-menu-list">
            {DEFAULT_MENU_TREE.map((menu) => {
              const expanded = expandedMenus.includes(menu.name);
              return (
                <Fragment key={menu.name}>
                  <div
                    className="sk-menu-row"
                    draggable
                    onDragStart={(event) => {
                      event.dataTransfer.setData("text/plain", menu.name);
                      event.dataTransfer.effectAllowed = "copy";
                    }}
                  >
                    <span
                      className="sk-menu-main"
                      onClick={() =>
                        setExpandedMenus((current) =>
                          expanded
                            ? current.filter((item) => item !== menu.name)
                            : [...current, menu.name],
                        )
                      }
                    >
                      <span className={`sk-menu-caret${expanded ? " is-open" : ""}`}>
                        <svg viewBox="0 0 1024 1024" fill="currentColor" aria-hidden>
                          <path d={MENU_CARET_PATH} />
                        </svg>
                      </span>
                      <span className="sk-menu-name">{menu.name}</span>
                    </span>
                    <span className="sk-menu-drag" aria-hidden>
                      <svg viewBox="64 64 896 896" fill="currentColor">
                        <path d={MENU_DRAG_PATH} />
                      </svg>
                    </span>
                  </div>
                  {expanded
                    ? menu.children.map((child) => (
                        <div
                          key={`${menu.name}-${child}`}
                          className="sk-menu-row is-child"
                          draggable
                          onDragStart={(event) => {
                            event.dataTransfer.setData("text/plain", child);
                            event.dataTransfer.effectAllowed = "copy";
                          }}
                        >
                          <span className="sk-menu-caret is-empty" />
                          <span className="sk-menu-name">{child}</span>
                        </div>
                      ))
                    : null}
                </Fragment>
              );
            })}
          </div>
          <div className="sk-menus-add">
            <SkButton
              variant="outline"
              className="sk-menus-add-btn"
              onClick={() => setAddOpen(true)}
            >
              + 添加自定义菜单
            </SkButton>
          </div>
        </SkCard>
        <div className="sk-menus-swap" aria-hidden>
          <svg viewBox="64 64 896 896" fill="currentColor">
            <path d={MENU_SWAP_PATH} />
          </svg>
        </div>
        <SkCard className="sk-menus-main">
          <div className="sk-toolbar">
            <div className="sk-title">
              自定义菜单
              <HelpTip text="自定义菜单说明" />
            </div>
            <div className="sk-toolbar-actions">
              <SkButton
                disabled={customTop.length === 0 && customLeft.length === 0}
                onClick={() => {
                  setCustomTop([]);
                  setCustomLeft([]);
                  show("已恢复默认菜单");
                }}
              >
                <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d={MENU_RELOAD_PATH} />
                </svg>
                恢复默认
              </SkButton>
              <SkButton
                onClick={() => {
                  setCustomTop([]);
                  setCustomLeft([]);
                }}
              >
                <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d={MENU_CLEAR_PATH} />
                </svg>
                重置
              </SkButton>
              <SkButton onClick={() => show("草稿保存成功")}>
                <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d={MENU_CONTAINER_PATH} />
                </svg>
                保存草稿
              </SkButton>
              <SkButton
                variant="primary"
                onClick={() => {
                  if (customTop.length === 0 && customLeft.length === 0) {
                    show("请先添加自定义菜单");
                    return;
                  }
                  show("发布成功");
                }}
              >
                <svg className="sk-btn-icon" viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d={MENU_SAVE_PATH} />
                </svg>
                发布
              </SkButton>
            </div>
          </div>
          <div className="sk-menu-editor">
            <div className="sk-menu-editor-labels">
              <div className="sk-menu-editor-label is-top">顶部菜单</div>
              <div className="sk-menu-editor-label is-left">左侧菜单</div>
            </div>
            <div className="sk-menu-editor-zones">
              <div
                className={`sk-menu-drop sk-menu-drop-top${
                  dragOver === "top" ? " is-over" : ""
                }`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragOver("top");
                }}
                onDragLeave={() => setDragOver(null)}
                onDrop={(event) => {
                  event.preventDefault();
                  addMenu(event.dataTransfer.getData("text/plain"), "top");
                  setDragOver(null);
                }}
              >
                {customTop.length ? (
                  customTop.map((name) => (
                    <span key={name} className="sk-menu-editor-chip">
                      {name}
                      <button type="button" onClick={() => removeChip("top", name)}>
                        ×
                      </button>
                    </span>
                  ))
                ) : (
                  <span className="sk-menu-empty-tip">
                    暂无数据，请从左侧默认菜单拖拽，搭建你的自定义菜单
                  </span>
                )}
              </div>
              <div
                className={`sk-menu-drop sk-menu-drop-left${
                  dragOver === "left" ? " is-over" : ""
                }`}
                onDragOver={(event) => {
                  event.preventDefault();
                  setDragOver("left");
                }}
                onDragLeave={() => setDragOver(null)}
                onDrop={(event) => {
                  event.preventDefault();
                  addMenu(event.dataTransfer.getData("text/plain"), "left");
                  setDragOver(null);
                }}
              >
                {customLeft.length ? (
                  customLeft.map((name) => (
                    <span key={name} className="sk-menu-editor-chip">
                      {name}
                      <button type="button" onClick={() => removeChip("left", name)}>
                        ×
                      </button>
                    </span>
                  ))
                ) : (
                  <SkEmpty text="暂无数据，请从左侧默认菜单拖拽，搭建你的自定义菜单" />
                )}
              </div>
            </div>
          </div>
        </SkCard>
      </div>

      <SkModal
        open={addOpen}
        title="添加自定义菜单"
        width={520}
        className="sk-menu-add-modal"
        onClose={() => setAddOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setAddOpen(false)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (!menuName.trim()) {
                  show("请输入菜单名称");
                  return;
                }
                addMenu(menuName, menuParent === "顶部菜单" ? "top" : "left");
                setAddOpen(false);
                setMenuName("");
                setMenuIcon("");
                setMenuUrl("");
                setMenuSort("");
                setMenuParent("");
                show("添加成功");
              }}
            >
              确 定
            </SkButton>
          </>
        }
      >
        <div className="sk-menu-form">
          <div className="sk-menu-field">
            <label className="sk-menu-label">
              <span className="sk-menu-required">*</span>菜单名称
            </label>
            <SkInput placeholder="请输入" value={menuName} onChange={setMenuName} />
          </div>
          <div className="sk-menu-field is-icon">
            <label className="sk-menu-label">
              <span className="sk-menu-required">*</span>菜单图标
            </label>
            <button type="button" className="sk-menu-icon-tile" aria-label="选择图标">
              {menuIcon ? (
                <SpriteIcon name={menuIcon} />
              ) : (
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
                  <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
                </svg>
              )}
            </button>
          </div>
          <div className="sk-menu-field">
            <label className="sk-menu-label">
              <span className="sk-menu-required">*</span>跳转地址
            </label>
            <SkInput placeholder="请输入" value={menuUrl} onChange={setMenuUrl} />
          </div>
          <div className="sk-menu-field">
            <label className="sk-menu-label">排序</label>
            <SkInput placeholder="请输入" value={menuSort} onChange={setMenuSort} />
          </div>
          <div className="sk-menu-field">
            <label className="sk-menu-label">上级菜单</label>
            <SkSelect
              placeholder="请选择"
              value={menuParent}
              options={["顶部菜单", "左侧菜单"]}
              onChange={setMenuParent}
            />
          </div>
        </div>
      </SkModal>
      {node}
    </div>
  );
}

/* 08 查看权限 ------------------------------------------------------------- */

const AUTH_SECTIONS = ["隐藏的部门/成员", "限制查看外部门", "限制查看所有人"];

const AUTH_EMPTY_SVG =
  '<svg class="ant-empty-img-simple" width="64" height="41" viewBox="0 0 64 41"><g transform="translate(0 1)" fill="none" fill-rule="evenodd"><ellipse class="ant-empty-img-simple-ellipse" fill="#F5F5F5" cx="32" cy="33" rx="32" ry="7"></ellipse><g class="ant-empty-img-simple-g" fill-rule="nonzero" stroke="#D9D9D9"><path d="M55 12.76L44.854 1.258C44.367.474 43.656 0 42.907 0H21.093c-.749 0-1.46.474-1.947 1.257L9 12.761V22h46v-9.24z"></path><path d="M41.613 15.931c0-1.605.994-2.93 2.227-2.931H55v18.137C55 33.26 53.68 35 52.05 35h-40.1C10.32 35 9 33.259 9 31.137V13h11.16c1.233 0 2.227 1.323 2.227 2.928v.022c0 1.605 1.005 2.901 2.237 2.901h14.752c1.232 0 2.237-1.308 2.237-2.913v-.007z" fill="#FAFAFA" class="ant-empty-img-simple-path"></path></g></g></svg>';

type AuthRow = {
  id: number;
  targets: string[];
  policy: string;
};

const AUTH_POLICY_LABELS: Record<string, string> = {
  "禁止全企业人员查看": "禁止全企业成员查看",
  "仅允许指定部门/成员查看": "仅允许指定部门/成员查看",
};

const EMPTY_AUTH: Record<string, AuthRow[]> = {
  [AUTH_SECTIONS[0]]: [],
  [AUTH_SECTIONS[1]]: [],
  [AUTH_SECTIONS[2]]: [],
};

export function ContactAuthPage() {
  const [rows, setRows] = useState<Record<string, AuthRow[]>>(EMPTY_AUTH);
  const [section, setSection] = useState<string | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [policy, setPolicy] = useState("禁止全企业人员查看");
  const [pickerOpen, setPickerOpen] = useState(false);
  const [alertVisible, setAlertVisible] = useState(true);
  const [removeTarget, setRemoveTarget] = useState<{ section: string; id: number } | null>(null);
  const { show, node } = useSkMessage();

  const togglePicked = (name: string) => {
    setPicked((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name],
    );
  };

  const openAddRow = (title: string) => {
    setEditingId(null);
    setSection(title);
    setPicked([]);
    setPolicy("禁止全企业人员查看");
  };

  const openEditRow = (title: string, row: AuthRow) => {
    setEditingId(row.id);
    setSection(title);
    setPicked(row.targets);
    setPolicy(row.policy);
  };

  return (
    <div className="sk-page sk-auth-page">
      <div className="sk-auth-main">
        <div className="sk-auth-title">通讯录查看权限</div>
        {alertVisible ? (
          <div className="sk-info-alert sk-auth-alert">
            <div className="sk-auth-alert-text">
              <div>
                1.当成员同时处于多个权限模块中，其权限优先级（权重）规则如下：限制查看所有人 &gt; 隐藏部门/成员权限 &gt; 限制查看外部门权限。
              </div>
              <div>
                2.当成员归属于某一部门，且成员与所在部门均单独设置了权限时，其权限优先级（权重）规则如下：成员&gt;部门。
              </div>
            </div>
            <button
              type="button"
              className="sk-alert-close"
              aria-label="close"
              onClick={() => setAlertVisible(false)}
            >
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d={MENU_CLOSE_PATH} />
              </svg>
            </button>
          </div>
        ) : null}
        {AUTH_SECTIONS.map((title) => (
          <div key={title} className="sk-auth-section">
            <div className="sk-auth-section-head">
              <div className="sk-auth-section-title">
                {title}
                <HelpTip text={`${title}说明`} />
              </div>
              <div className="sk-auth-section-actions">
                <SkButton onClick={() => show("刷新成功")}>
                  <svg
                    className="sk-btn-icon"
                    viewBox="64 64 896 896"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d={MENU_RELOAD_PATH} />
                  </svg>
                  刷新
                </SkButton>
                <SkButton
                  variant="outline"
                  onClick={() => openAddRow(title)}
                >
                  <svg
                    className="sk-btn-icon"
                    viewBox="64 64 896 896"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
                    <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
                  </svg>
                  新增
                </SkButton>
              </div>
            </div>
            <SkTable
              className="sk-auth-table"
              columns={[
                { key: "target", title: "部门/成员", width: "60%" },
                { key: "info", title: "通讯录信息", width: "30%" },
                { key: "op", title: "操作", width: "10%" },
              ]}
              rows={(rows[title] ?? []).map((row) => [
                <div key="targets" className="sk-auth-source-list">
                  {row.targets.map((target) => (
                    <span key={target} className="sk-auth-row-tag">
                      <svg
                        viewBox="64 64 896 896"
                        fill="currentColor"
                        aria-hidden
                      >
                        <path d={USER_ICON_PATH} />
                      </svg>
                      {target}
                    </span>
                  ))}
                </div>,
                AUTH_POLICY_LABELS[row.policy] ?? row.policy,
                <span key="op" className="sk-auth-row-actions">
                  <SkActionLink onClick={() => openEditRow(title, row)}>
                    编辑
                  </SkActionLink>
                  <SkActionLink
                    danger
                    onClick={() => setRemoveTarget({ section: title, id: row.id })}
                  >
                    删除
                  </SkActionLink>
                </span>,
              ])}
              emptyContent={
                <div className="sk-auth-empty">
                  <div
                    className="sk-auth-empty-image"
                    dangerouslySetInnerHTML={{ __html: AUTH_EMPTY_SVG }}
                  />
                  <p>暂无数据</p>
                </div>
              }
            />
          </div>
        ))}
      </div>

      <SkModal
        open={section !== null}
        title={`${editingId !== null ? "编辑" : "添加"}${section ?? ""}`}
        width={800}
        className="sk-auth-add-modal"
        onClose={() => {
          setSection(null);
          setEditingId(null);
        }}
        footer={
          <>
            <SkButton
              onClick={() => {
                setSection(null);
                setEditingId(null);
              }}
            >
              取 消
            </SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (!section || picked.length === 0) {
                  show("请选择部门或成员");
                  return;
                }
                setRows((current) => ({
                  ...current,
                  [section]:
                    editingId !== null
                      ? (current[section] ?? []).map((row) =>
                          row.id === editingId
                            ? { ...row, targets: picked, policy }
                            : row,
                        )
                      : [
                          ...(current[section] ?? []),
                          { id: Date.now(), targets: picked, policy },
                        ],
                }));
                setSection(null);
                setEditingId(null);
                show(editingId !== null ? "保存成功" : "添加成功");
              }}
            >
              确 定
            </SkButton>
          </>
        }
      >
        <div className="sk-auth-add-content">
          <div
            className={`sk-auth-select-box is-left${picked.length ? " has-value" : ""}`}
            onClick={() => {
              if (!picked.length) setPickerOpen(true);
            }}
          >
            {picked.length ? (
              <div className="sk-auth-user-list">
                {picked.map((name) => (
                  <span key={name} className="sk-auth-tag">
                    <svg
                      className="sk-auth-tag-icon"
                      viewBox="64 64 896 896"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={USER_ICON_PATH} />
                    </svg>
                    {name}
                    <button
                      type="button"
                      className="sk-auth-tag-del"
                      aria-label="remove"
                      onClick={(event) => {
                        event.stopPropagation();
                        togglePicked(name);
                      }}
                    >
                      <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                        <path d={MENU_CLOSE_PATH} />
                      </svg>
                    </button>
                  </span>
                ))}
                <SkButton
                  variant="outline"
                  className="sk-auth-edit-btn"
                  onClick={() => setPickerOpen(true)}
                >
                  <svg
                    className="sk-auth-edit-icon"
                    viewBox="64 64 896 896"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
                    <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
                  </svg>
                  编辑
                </SkButton>
              </div>
            ) : (
              <div className="sk-auth-empty-box">
                <svg
                  className="sk-auth-plus"
                  viewBox="64 64 896 896"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z" />
                  <path d="M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z" />
                </svg>
                <span>添加成员、部门</span>
              </div>
            )}
          </div>
          <div className="sk-auth-add-desc">的通讯录信息</div>
          <div className="sk-auth-select-box is-right">
            <SkSelect
              value={policy}
              options={["禁止全企业人员查看", "仅允许指定部门/成员查看"]}
              onChange={setPolicy}
            />
          </div>
        </div>
      </SkModal>

      <PickerModal
        open={pickerOpen}
        title="请选择部门或成员"
        exclude={[]}
        selected={picked}
        onChange={setPicked}
        onClose={() => setPickerOpen(false)}
        onOk={() => setPickerOpen(false)}
      />

      <SkConfirm
        open={removeTarget !== null}
        content="确定删除该权限规则吗？"
        danger
        onCancel={() => setRemoveTarget(null)}
        onOk={() => {
          if (removeTarget) {
            setRows((current) => ({
              ...current,
              [removeTarget.section]: (current[removeTarget.section] ?? []).filter(
                (row) => row.id !== removeTarget.id,
              ),
            }));
            show("删除成功");
          }
          setRemoveTarget(null);
        }}
      />
      {node}
    </div>
  );
}

/* 09 资料显示 ------------------------------------------------------------- */

const DISPLAY_FIELDS = [
  "姓名",
  "部门",
  "职位",
  "职称",
  "工号",
  "手机号码",
  "邮箱地址",
  "直属上级",
  "所属角色",
  "性别",
  "出生年月",
  "政治面貌",
];

const DISPLAY_FIXED_FIELDS = ["姓名", "部门"];

const DISPLAY_EDIT_ICON =
  "M257.7 752c2 0 4-.2 6-.5L431.9 722c2-.4 3.9-1.3 5.3-2.8l423.9-423.9a9.96 9.96 0 000-14.1L694.9 114.9c-1.9-1.9-4.4-2.9-7.1-2.9s-5.2 1-7.1 2.9L256.8 538.8c-1.5 1.5-2.4 3.3-2.8 5.3l-29.5 168.2a33.5 33.5 0 009.4 29.8c6.6 6.4 14.9 9.9 23.8 9.9zm67.4-174.4L687.8 215l73.3 73.3-362.7 362.6-88.9 15.7 15.6-89zM880 836H144c-17.7 0-32 14.3-32 32v36c0 4.4 3.6 8 8 8h784c4.4 0 8-3.6 8-8v-36c0-17.7-14.3-32-32-32z";

const DISPLAY_VIEW_ICON =
  "M688 312v-48c0-4.4-3.6-8-8-8H296c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h384c4.4 0 8-3.6 8-8zm-392 88c-4.4 0-8 3.6-8 8v48c0 4.4 3.6 8 8 8h184c4.4 0 8-3.6 8-8v-48c0-4.4-3.6-8-8-8H296zm144 452H208V148h560v344c0 4.4 3.6 8 8 8h56c4.4 0 8-3.6 8-8V108c0-17.7-14.3-32-32-32H168c-17.7 0-32 14.3-32 32v784c0 17.7 14.3 32 32 32h272c4.4 0 8-3.6 8-8v-56c0-4.4-3.6-8-8-8zm445.7 51.5l-93.3-93.3C814.7 780.7 828 743.9 828 704c0-97.2-78.8-176-176-176s-176 78.8-176 176 78.8 176 176 176c35.8 0 69-10.7 96.8-29l94.7 94.7c1.6 1.6 3.6 2.3 5.6 2.3s4.1-.8 5.6-2.3l31-31a7.9 7.9 0 000-11.2zM652 816c-61.9 0-112-50.1-112-112s50.1-112 112-112 112 50.1 112 112-50.1 112-112 112z";

const DISPLAY_PLUS_ICON =
  "M482 152h60q8 0 8 8v704q0 8-8 8h-60q-8 0-8-8V160q0-8 8-8z M192 474h672q8 0 8 8v60q0 8-8 8H160q-8 0-8-8v-60q0-8 8-8z";

type SensitiveRule = {
  id: number;
  targets: string[];
  fields: string[];
};

function DisplayFieldGrid({
  value,
  onChange,
}: {
  value: string[];
  onChange: (next: string[]) => void;
}) {
  return (
    <div className="sk-display-grid">
      {DISPLAY_FIELDS.map((name) => {
        const disabled = DISPLAY_FIXED_FIELDS.includes(name);
        return (
          <div key={name} className="sk-display-field">
            <SkCheckbox
              label={name}
              checked={disabled || value.includes(name)}
              disabled={disabled}
              onChange={(checked) => {
                if (disabled) return;
                onChange(
                  checked
                    ? [...value, name]
                    : value.filter((item) => item !== name),
                );
              }}
            />
          </div>
        );
      })}
    </div>
  );
}

export function ContactDisplayPage() {
  const [fields, setFields] = useState([
    "姓名",
    "部门",
    "职位",
    "手机号码",
    "邮箱地址",
    "性别",
  ]);
  const [draft, setDraft] = useState<string[]>(fields);
  const [editOpen, setEditOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [addOpen, setAddOpen] = useState(false);
  const [ruleEditingId, setRuleEditingId] = useState<number | null>(null);
  const [ruleMembers, setRuleMembers] = useState<string[]>([]);
  const [ruleFields, setRuleFields] = useState<string[]>([]);
  const [rulePickerOpen, setRulePickerOpen] = useState(false);
  const [ruleAlertVisible, setRuleAlertVisible] = useState(true);
  const [rules, setRules] = useState<SensitiveRule[]>([]);
  const { show, node } = useSkMessage();

  const memberCount = new Set(rules.flatMap((rule) => rule.targets)).size;

  const openAddRule = () => {
    setRuleEditingId(null);
    setRuleMembers([]);
    setRuleFields([]);
    setRuleAlertVisible(true);
    setAddOpen(true);
  };

  const openEditRule = (rule: SensitiveRule) => {
    setRuleEditingId(rule.id);
    setRuleMembers(rule.targets);
    setRuleFields(
      rule.fields.filter((item) => !DISPLAY_FIXED_FIELDS.includes(item)),
    );
    setRuleAlertVisible(true);
    setAddOpen(true);
  };

  const saveRule = () => {
    if (ruleMembers.length === 0) {
      show("请选择部门或成员");
      return;
    }
    const displayFields = Array.from(
      new Set([...DISPLAY_FIXED_FIELDS, ...ruleFields]),
    );
    if (ruleEditingId !== null) {
      setRules((current) =>
        current.map((rule) =>
          rule.id === ruleEditingId
            ? { ...rule, targets: ruleMembers, fields: displayFields }
            : rule,
        ),
      );
    } else {
      setRules((current) => [
        ...current,
        { id: Date.now(), targets: ruleMembers, fields: displayFields },
      ]);
    }
    setAddOpen(false);
    setRuleEditingId(null);
    show(ruleEditingId !== null ? "保存成功" : "添加成功");
  };

  return (
    <div className="sk-page sk-display-page">
      <div className="sk-display-main">
        <div className="sk-display-header">成员资料显示</div>
        <div className="sk-display-section-title">
          企业内资料展示
          <HelpTip text="企业内资料展示说明" />
        </div>
        <div className="sk-display-setting">
          <div className="sk-display-setting-item">
            <div className="sk-display-setting-label">个人信息显示</div>
            <div className="sk-display-setting-value">{fields.join("、")}</div>
            <button
              type="button"
              className="sk-display-action"
              onClick={() => {
                setDraft(fields);
                setEditOpen(true);
              }}
            >
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d={DISPLAY_EDIT_ICON} />
              </svg>
              修改
            </button>
          </div>
          <div className="sk-display-setting-item">
            <div className="sk-display-setting-label">敏感成员信息显示</div>
            <div className="sk-display-setting-value">
              {rules.length}条规则，{memberCount}位成员，0个部门
            </div>
            <button
              type="button"
              className="sk-display-action"
              onClick={() => setRulesOpen(true)}
            >
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d={DISPLAY_VIEW_ICON} />
              </svg>
              查看
            </button>
          </div>
        </div>
      </div>

      <SkModal
        open={editOpen}
        title="个人信息显示"
        width={880}
        className="sk-display-modal"
        onClose={() => setEditOpen(false)}
        footer={
          <>
            <SkButton onClick={() => setEditOpen(false)}>取 消</SkButton>
            <SkButton
              variant="primary"
              onClick={() => {
                if (draft.length === 0) {
                  show("请至少选择一个字段");
                  return;
                }
                setFields(draft);
                setEditOpen(false);
                show("保存成功");
              }}
            >
              确 定
            </SkButton>
          </>
        }
      >
        <div className="sk-display-modal-content is-edit">
          <div className="sk-display-subtitle">基本信息</div>
          <DisplayFieldGrid value={draft} onChange={setDraft} />
          <div className="sk-display-subtitle">拓展字段</div>
          <div className="sk-display-empty">
            <SkEmpty text="暂无数据" />
          </div>
        </div>
      </SkModal>

      <SkDrawer
        open={rulesOpen}
        title="敏感成员信息列表"
        width={1000}
        className="sk-display-drawer"
        onClose={() => setRulesOpen(false)}
      >
        <div className="sk-display-drawer-head">
          <span className="sk-display-drawer-title">敏感成员规则列表</span>
          <div className="sk-auth-section-actions">
            <SkButton onClick={() => show("刷新成功")}>
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d={MENU_RELOAD_PATH} />
              </svg>
              刷新
            </SkButton>
            <SkButton variant="outline" onClick={openAddRule}>
              <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                <path d={DISPLAY_PLUS_ICON} />
              </svg>
              新增
            </SkButton>
          </div>
        </div>
        <SkTable
          className="sk-auth-table sk-display-rule-table"
          columns={[
            { key: "target", title: "部门/成员" },
            { key: "display", title: "显示", width: "40%" },
            { key: "op", title: "操作", width: 120 },
          ]}
          rows={rules.map((rule) => [
            <div key="targets" className="sk-auth-source-list">
              {rule.targets.map((target) => (
                <span key={target} className="sk-auth-row-tag">
                  <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                    <path d={USER_ICON_PATH} />
                  </svg>
                  {target}
                </span>
              ))}
            </div>,
            rule.fields.join("、"),
            <span key="op" className="sk-auth-row-actions">
              <SkActionLink onClick={() => openEditRule(rule)}>
                编辑
              </SkActionLink>
              <SkActionLink
                danger
                onClick={() =>
                  setRules((current) =>
                    current.filter((item) => item.id !== rule.id),
                  )
                }
              >
                删除
              </SkActionLink>
            </span>,
          ])}
          emptyContent={
            <div className="sk-auth-empty">
              <div
                className="sk-auth-empty-image"
                dangerouslySetInnerHTML={{ __html: AUTH_EMPTY_SVG }}
              />
              <p>暂无数据</p>
            </div>
          }
        />
      </SkDrawer>

      <SkModal
        open={addOpen}
        title={`${ruleEditingId !== null ? "编辑" : "添加"}敏感成员信息显示`}
        width={880}
        className="sk-display-modal sk-display-add-modal"
        onClose={() => {
          setAddOpen(false);
          setRuleEditingId(null);
        }}
        footer={
          <>
            <SkButton
              onClick={() => {
                setAddOpen(false);
                setRuleEditingId(null);
              }}
            >
              取 消
            </SkButton>
            <SkButton variant="primary" onClick={saveRule}>
              确 定
            </SkButton>
          </>
        }
      >
        <div className="sk-display-modal-content is-add">
          {ruleAlertVisible ? (
            <div className="sk-info-alert sk-display-alert">
              <div className="sk-display-alert-text">
                被勾选的字段为需要显示的信息
              </div>
              <button
                type="button"
                className="sk-alert-close"
                aria-label="close"
                onClick={() => setRuleAlertVisible(false)}
              >
                <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                  <path d={MENU_CLOSE_PATH} />
                </svg>
              </button>
            </div>
          ) : null}
          <div className="sk-display-picker-field">
            <label className="sk-display-picker-label">
              <span className="sk-menu-required">*</span>部门/成员
            </label>
            {ruleMembers.length ? (
              <div className="sk-auth-user-list">
                {ruleMembers.map((name) => (
                  <span key={name} className="sk-auth-tag">
                    <svg
                      className="sk-auth-tag-icon"
                      viewBox="64 64 896 896"
                      fill="currentColor"
                      aria-hidden
                    >
                      <path d={USER_ICON_PATH} />
                    </svg>
                    {name}
                    <button
                      type="button"
                      className="sk-auth-tag-del"
                      aria-label="remove"
                      onClick={() =>
                        setRuleMembers((current) =>
                          current.filter((item) => item !== name),
                        )
                      }
                    >
                      <svg viewBox="64 64 896 896" fill="currentColor" aria-hidden>
                        <path d={MENU_CLOSE_PATH} />
                      </svg>
                    </button>
                  </span>
                ))}
                <SkButton
                  variant="outline"
                  className="sk-auth-edit-btn"
                  onClick={() => setRulePickerOpen(true)}
                >
                  <svg
                    className="sk-auth-edit-icon"
                    viewBox="64 64 896 896"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path d={DISPLAY_PLUS_ICON} />
                  </svg>
                  编辑
                </SkButton>
              </div>
            ) : (
              <SkButton
                variant="outline"
                className="sk-auth-edit-btn"
                onClick={() => setRulePickerOpen(true)}
              >
                <svg
                  className="sk-auth-edit-icon"
                  viewBox="64 64 896 896"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d={DISPLAY_PLUS_ICON} />
                </svg>
                编辑
              </SkButton>
            )}
          </div>
          <div className="sk-display-subtitle">基本信息</div>
          <DisplayFieldGrid value={ruleFields} onChange={setRuleFields} />
          <div className="sk-display-subtitle">拓展字段</div>
          <div className="sk-display-empty">
            <SkEmpty text="暂无数据" />
          </div>
        </div>
      </SkModal>

      <PickerModal
        open={rulePickerOpen}
        title="请选择部门或成员"
        exclude={[]}
        selected={ruleMembers}
        onChange={setRuleMembers}
        onClose={() => setRulePickerOpen(false)}
        onOk={() => setRulePickerOpen(false)}
      />
      {node}
    </div>
  );
}

/* 成员申请列表 ------------------------------------------------------------ */

export function MemberApplicationsPage() {
  const [status, setStatus] = useState("待审核");

  return (
    <div className="sk-page sk-applications-page">
      <SkCard className="sk-applications-card">
        <div className="sk-applications-body">
          <h2 className="sk-applications-title">成员申请列表</h2>
          <div className="sk-applications-filter">
            <span className="sk-applications-filter-label">状态：</span>
            {["全部", "待审核", "已通过", "已拒绝"].map((item) => (
              <span
                key={item}
                className={`sk-status-pill${status === item ? " is-active" : ""}`}
                onClick={() => setStatus(item)}
              >
                {item}
              </span>
            ))}
          </div>
          <SkTable
            columns={[
              { key: "applicant", title: "申请人" },
              { key: "phone", title: "手机号码" },
              { key: "dept", title: "部门" },
              { key: "way", title: "邀请方式" },
              { key: "op", title: "操作" },
            ]}
            rows={[]}
            className="sk-table-applications"
          />
        </div>
      </SkCard>
    </div>
  );
}
