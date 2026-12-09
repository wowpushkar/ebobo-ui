import {
  Button,
  DataTable,
  Dialog,
  Menu,
  Select,
  TextField,
  type DataTableColumns,
} from "@pushkar/ui";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

type ProjectStatus = "active" | "draft" | "archived";

interface Project {
  id: string;
  name: string;
  team: string;
  status: ProjectStatus;
  updated: string;
}

const initialProjects: Project[] = [
  { id: "PS-018", name: "Атлас", team: "Дизайн", status: "active", updated: "2026-12-09" },
  { id: "PS-017", name: "Модуль", team: "Разработка", status: "draft", updated: "2026-12-08" },
  { id: "PS-016", name: "Навигатор", team: "Исследования", status: "active", updated: "2026-12-04" },
  { id: "PS-015", name: "Старт", team: "Дизайн", status: "active", updated: "2026-12-02" },
  { id: "PS-014", name: "Контур", team: "Разработка", status: "archived", updated: "2026-11-27" },
  { id: "PS-013", name: "Маяк", team: "Исследования", status: "draft", updated: "2026-11-21" },
];

const statuses: Record<ProjectStatus, string> = {
  active: "Активен",
  draft: "Черновик",
  archived: "В архиве",
};

const statusOptions = [
  { value: "active", label: statuses.active },
  { value: "draft", label: statuses.draft },
  { value: "archived", label: statuses.archived },
];

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric", month: "short", year: "numeric", timeZone: "UTC",
});

function Projects() {
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<ProjectStatus>();
  const [editing, setEditing] = useState<Project | null>(null);
  const [draft, setDraft] = useState("");
  const [invalid, setInvalid] = useState(false);

  const search = query.trim().toLocaleLowerCase("ru");
  const filtered = projects.filter((project) =>
    project.name.toLocaleLowerCase("ru").includes(search) && (!status || project.status === status),
  );

  function edit(project: Project) {
    setEditing(project);
    setDraft(project.name);
    setInvalid(false);
  }

  function archive(id: string) {
    setProjects((current) => current.map((project) => project.id === id ? { ...project, status: "archived" } : project));
  }

  function save() {
    const name = draft.trim();
    if (!name) {
      setInvalid(true);
      return;
    }
    setProjects((current) => current.map((project) => project.id === editing?.id ? { ...project, name } : project));
    setEditing(null);
  }

  const columns: DataTableColumns<Project> = [
    {
      title: "Проект",
      key: "name",
      dataIndex: "name",
      sorter: (a, b) => a.name.localeCompare(b.name, "ru"),
      render: (name: string, project) => (
        <Button className="projects-link" variant="link" size="sm" onClick={() => edit(project)}>
          {name}
        </Button>
      ),
    },
    { title: "Команда", key: "team", dataIndex: "team" },
    {
      title: "Статус",
      key: "status",
      dataIndex: "status",
      render: (value: ProjectStatus) => <span className="projects-status" data-status={value}>{statuses[value]}</span>,
    },
    {
      title: "Обновлён",
      key: "updated",
      dataIndex: "updated",
      sorter: (a, b) => a.updated.localeCompare(b.updated),
      render: (value: string) => <time className="projects-date" dateTime={value}>{dateFormat.format(new Date(value))}</time>,
    },
    {
      title: "Действия",
      key: "actions",
      align: "right",
      render: (_: unknown, project) => (
        <Menu
          items={[
            { key: "rename", label: "Переименовать" },
            { key: "archive", label: "Архивировать", disabled: project.status === "archived", danger: true },
          ]}
          onAction={(action) => action === "rename" ? edit(project) : archive(project.id)}
          placement="bottomRight"
        >
          <Button size="sm" variant="ghost" aria-label={"Действия проекта " + project.name}>⋯</Button>
        </Menu>
      ),
    },
  ];

  return (
    <section className="projects" aria-labelledby="projects-title">
      <header className="projects-header">
        <div>
          <h1 className="projects-title" id="projects-title">Проекты</h1>
          <p className="story-note">Просмотр, фильтрация и редактирование проектов команды.</p>
        </div>
      </header>

      <div className="projects-toolbar">
        <div className="projects-filters">
          <TextField aria-label="Поиск проектов" value={query} onValueChange={setQuery} placeholder="Поиск по названию" allowClear />
          <Select<ProjectStatus>
            className="projects-filter"
            aria-label="Фильтр по статусу"
            placeholder="Все статусы"
            options={statusOptions}
            value={status}
            onValueChange={setStatus}
            allowClear
          />
        </div>
        <span className="story-result" role="status">{filtered.length} из {projects.length}</span>
      </div>

      <DataTable
        aria-label="Список проектов"
        rows={filtered}
        columns={columns}
        rowKey="id"
        pagination={false}
        scroll={{ x: 650 }}
        locale={{ emptyText: <div className="projects-empty">По этим фильтрам ничего не найдено</div> }}
      />

      <Dialog
        open={editing !== null}
        onOpenChange={(open) => { if (!open) setEditing(null); }}
        title="Редактировать проект"
        onConfirm={save}
        okText="Сохранить"
        destroyOnHidden
      >
        <div className="story-stack">
          <p className="story-note">Новое название увидят участники проекта.</p>
          <TextField
            label="Название проекта"
            value={draft}
            onValueChange={setDraft}
            error={invalid && !draft.trim() ? "Введите название проекта" : undefined}
            onPressEnter={save}
            autoFocus
          />
        </div>
      </Dialog>
    </section>
  );
}

const meta = { title: "Сценарии/Проекты", tags: ["!autodocs"] } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const ProjectList: Story = { name: "Список проектов", render: () => <Projects /> };
