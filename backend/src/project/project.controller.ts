import { Controller, Get, Param } from "@nestjs/common"
import { ProjectProvider } from "./project.provider"
import { Project, Type } from "@core"

@Controller("projects")
export class ProjectController {
	constructor(private readonly repo: ProjectProvider) {}

	@Get()
	async getAll(): Promise<Project[]> {
		return this.repo.getAll()
	}

	@Get(":id")
	async getId(@Param("id") id: string): Promise<Project | null> {
		return this.repo.getId(Number(id))
	}
}
