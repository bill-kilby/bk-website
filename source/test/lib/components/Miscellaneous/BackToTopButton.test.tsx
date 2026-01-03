import BackToTopButton from "../../../../src/lib/components/Miscellaneous/BackToTopButton.js"
import { fireEvent, render, screen } from "@testing-library/react"

test ("BackToTopButton_WhenClicked_GoesToTopOfPage", () => {
    // Assemble
    let spy = vi.spyOn(window, "scrollTo").mockResolvedValue();

    render(<BackToTopButton />);
    const btn = screen.getByRole("button");

    // Act
    fireEvent.click(btn);

    // Assert
    expect(window.scrollTo).toHaveBeenCalledWith({
        top: 0,
        behavior: "smooth"
    })
    
    // Cleanup
    spy.mockClear();
})