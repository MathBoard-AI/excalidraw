import React from "react";

import { Excalidraw } from "../index";
import { API } from "../tests/helpers/api";
import { fireEvent, render } from "../tests/test-utils";

import type { SocketId } from "../types";

const { h } = window;

describe("actionGoToCollaborator", () => {
  it("should keep collaborator avatars read-only", async () => {
    const { container } = await render(<Excalidraw />);

    API.updateScene({
      collaborators: new Map([
        [
          "socket-1" as SocketId,
          {
            username: "Alice",
          },
        ],
      ]),
    });

    const avatar = container.querySelector(".UserList .Avatar");

    expect(avatar).not.toBeNull();

    fireEvent.click(avatar!);

    expect(h.state.userToFollow).toBe(null);
    expect(container.querySelector(".follow-mode")).toBeNull();
  });
});
